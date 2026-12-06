import { kv } from "./store";
import { decrypt, encrypt, lookupHash, newCode, newId, newToken, normCode } from "./crypto";

export type Deck = { id: string; name: string; embed: string; original: string };
export type LogLine = { t: number; msg: string };
export type Person = {
  id: string; name: string; email: string;
  codeEnc: string;                         // encrypted access code
  tokensEnc: Record<string, string>;       // deckId | "all" -> encrypted link token
  decks: string[];
  expires: number; maxOpens: number; session: number;
  wm: boolean; lockDevice: boolean; protect: boolean; revoked: boolean;
  opens: number; last: number; device: string | null; emailed: number;
  log: LogLine[]; created: number;
};
export type Signature = {
  signoff: string; name: string; role: string; company: string; phone: string; email: string; website: string; address: string;
  instagram: string; linkedin: string; photo: string; disclaimer: string; saveTrees: string;
};
export type Template = { subject: string; body: string; sig: Signature };

const K = {
  person: (id: string) => `pd:p:${id}`,
  people: "pd:people",
  token: (t: string) => `pd:t:${lookupHash(t)}`,
  code: (c: string) => `pd:c:${lookupHash(normCode(c))}`,
  decks: "pd:decks",
  tpl: "pd:tpl",
};

export const DEFAULT_DECKS: Deck[] = [
  { id: "growth", name: "Growth Marketing", embed: "", original: "https://canva.link/yl3n3shoy0ha6qv" },
  { id: "content", name: "Content Production", embed: "", original: "https://canva.link/cn9hztoc9nz0fkf" },
];
export const DEFAULT_TEMPLATE: Template = {
  subject: "Your private presentation from Dibiz",
  body: `Hi {first_name},

It was great speaking with you. As discussed, here {is_are} {decks}, put together for your brand.

Your private link:
{link}

This link is private and made just for you. It opens on the first device you use and stays active until {expiry}. If you are asked for a code, please use {code}.

I would be happy to walk you through it on a quick call. Just reply to this email whenever it suits you.

{signature}`,
  // Matches the founder's own email signature.
  sig: {
    signoff: "Warm regards,",
    name: "Vaibhav Sharma",
    role: "Founder",
    company: "",
    phone: "+91 - 8879598954",
    email: "",
    website: "https://www.dibizstudio.in",
    instagram: "https://www.instagram.com/dibizstudio",
    linkedin: "https://in.linkedin.com/company/dibiz-studio",
    address: "Mumbai, India",
    photo: "https://www.dibizstudio.in/email/vaibhav-sharma-signature.jpg",
    disclaimer:
      "This email and any files transmitted with it are confidential and intended solely to use the individual or entity to whom they are addressed. If you have received this email in error, please notify the system manager.",
    saveTrees: "Save Trees: Please don't print this e-mail unless you really need to.",
  },
};

export const getDecks = async () => (await kv.getJSON<Deck[]>(K.decks)) ?? DEFAULT_DECKS;
export const saveDecks = (d: Deck[]) => kv.setJSON(K.decks, d);
export const getTemplate = async () => {
  const t = await kv.getJSON<Template>(K.tpl);
  return t ? { ...DEFAULT_TEMPLATE, ...t, sig: { ...DEFAULT_TEMPLATE.sig, ...t.sig } } : DEFAULT_TEMPLATE;
};
export const saveTemplate = (t: Template) => kv.setJSON(K.tpl, t);

export const getPerson = (id: string) => kv.getJSON<Person>(K.person(id));
export const savePerson = (p: Person) => kv.setJSON(K.person(p.id), p);
export async function listPeople() {
  const ids = await kv.smembers(K.people);
  const rows = await kv.mget(ids.map(K.person));
  return rows.filter(Boolean).map((r) => JSON.parse(r!) as Person).sort((a, b) => b.created - a.created);
}
export function addLog(p: Person, msg: string) {
  p.log.unshift({ t: Date.now(), msg });
  p.log = p.log.slice(0, 80);
}

export async function createPerson(input: {
  name: string; email: string; decks: string[]; days: number; maxOpens: number; session: number;
  wm: boolean; lockDevice: boolean; protect: boolean;
}) {
  const code = newCode();
  const tokens: Record<string, string> = { all: newToken() };
  input.decks.forEach((d) => (tokens[d] = newToken()));
  const p: Person = {
    id: newId(), name: input.name, email: input.email, decks: input.decks,
    codeEnc: encrypt(code),
    tokensEnc: Object.fromEntries(Object.entries(tokens).map(([k, v]) => [k, encrypt(v)])),
    expires: input.days ? Date.now() + input.days * 864e5 : 0,
    maxOpens: input.maxOpens, session: input.session, wm: input.wm, lockDevice: input.lockDevice, protect: input.protect,
    revoked: false, opens: 0, last: 0, device: null, emailed: 0, log: [], created: Date.now(),
  };
  addLog(p, "Admin: access created");
  await savePerson(p);
  await kv.sadd(K.people, p.id);
  await kv.set(K.code(code), p.id);
  for (const [deck, t] of Object.entries(tokens)) await kv.set(K.token(t), `${p.id}|${deck}`);
  return p;
}

export async function deletePerson(p: Person) {
  await kv.del(K.code(decrypt(p.codeEnc)));
  for (const enc of Object.values(p.tokensEnc)) await kv.del(K.token(decrypt(enc)));
  await kv.del(`pd:dev:${p.id}`);
  await kv.srem(K.people, p.id);
  await kv.del(K.person(p.id));
}

export async function findByToken(token: string) {
  if (!/^[A-Za-z0-9]{6,32}$/.test(token)) return null;
  const v = await kv.get(K.token(token));
  if (!v) return null;
  const [id, deck] = v.split("|");
  const p = await getPerson(id);
  return p ? { person: p, deck: deck === "all" ? null : deck } : null;
}
export async function findByCode(code: string) {
  const c = normCode(code);
  if (c.length !== 8) return null;
  const id = await kv.get(K.code(c));
  return id ? getPerson(id) : null;
}

export function status(p: Person): ["Active" | "Revoked" | "Expired" | "Limit reached", "ok" | "bad" | "warn"] {
  if (p.revoked) return ["Revoked", "bad"];
  if (p.expires && Date.now() > p.expires) return ["Expired", "warn"];
  if (p.maxOpens && p.opens >= p.maxOpens) return ["Limit reached", "warn"];
  return ["Active", "ok"];
}

/** What the admin screen gets: the stored record with code and link tokens decrypted. */
export function forAdmin(p: Person) {
  const { codeEnc, tokensEnc, ...rest } = p;
  return { ...rest, code: decrypt(codeEnc), tokens: Object.fromEntries(Object.entries(tokensEnc).map(([k, v]) => [k, decrypt(v)])), status: status(p) };
}
export type AdminPerson = ReturnType<typeof forAdmin>;

/** Accepts a Canva view/embed link or the full embed code, returns the embeddable URL. */
export function toEmbed(input: string): { ok: true; url: string } | { ok: false; msg: string } {
  let v = (input || "").trim();
  const m = v.match(/src\s*=\s*["']([^"']+)["']/i);
  if (m) v = m[1];
  v = v.replace(/&amp;/g, "&");
  if (!v) return { ok: false, msg: "Paste the Canva link or the embed code." };
  if (/canva\.link\//i.test(v)) return { ok: false, msg: "This is the short canva.link. Open it once in your browser, then copy the full address from the address bar (canva.com/design/…) and paste that here." };
  let u: URL;
  try { u = new URL(v); } catch { return { ok: false, msg: "That doesn't look like a link." }; }
  if (!/(^|\.)canva\.com$/i.test(u.hostname)) return { ok: false, msg: "Please use a canva.com link." };
  const dm = u.pathname.match(/^\/design\/([A-Za-z0-9_-]+)\/([A-Za-z0-9_-]+)/);
  if (!dm) return { ok: false, msg: "Use the design's view or embed link (canva.com/design/…)." };
  return { ok: true, url: `https://www.canva.com/design/${dm[1]}/${dm[2]}/view?embed` };
}
