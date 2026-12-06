import { cookies } from "next/headers";
import { decrypt, newToken, sign, unsign } from "./crypto";
import { addLog, findByCode, findByToken, getDecks, savePerson } from "./data";
import { kv } from "./store";
import { cookieOpts } from "./auth";

const DEVICE_COOKIE = "dz_dev";
const VIEW_COOKIE = "dz_view";
const FAIL_MAX = 5, FAIL_LOCK_S = 30;

type View = { pid: string; exp: number };

export type VerifyResult =
  | { ok: true; person: { name: string; code: string; wm: boolean; protect: boolean; secondsLeft: number }; decks: { id: string; name: string; embed: string }[]; direct: boolean }
  | { ok: false; msg: string };

/**
 * The only place a Canva embed URL leaves the server: after every rule below has passed.
 * Re-opening within an active viewing session (e.g. a page refresh) does not count as a new open.
 */
export async function verifyAccess(input: { token?: string; code?: string }, ip: string): Promise<VerifyResult> {
  const failKey = `pd:rl:fail:${ip}`;
  const fails = Number(await kv.get(failKey)) || 0;
  if (fails >= FAIL_MAX) return { ok: false, msg: `Too many tries. Please wait ${Math.max(1, await kv.ttl(failKey))} seconds.` };

  const found = input.token ? await findByToken(input.token) : input.code ? await findByCode(input.code).then((p) => (p ? { person: p, deck: null } : null)) : null;
  if (!found) {
    const n = await kv.incr(failKey);
    if (n === 1 || n >= FAIL_MAX) await kv.expire(failKey, FAIL_LOCK_S);
    return { ok: false, msg: input.token ? "This link isn't valid." : "That code doesn't match. Please check and try again." };
  }
  await kv.del(failKey);
  const { person: p, deck } = found;
  const jar = await cookies();

  let device = jar.get(DEVICE_COOKIE)?.value;
  const freshDevice = !device || !/^[A-Za-z0-9]{10,40}$/.test(device);
  if (freshDevice) device = newToken() + newToken();
  const keepDevice = () => { if (freshDevice) jar.set(DEVICE_COOKIE, device!, cookieOpts(60 * 60 * 24 * 400)); };

  const fail = async (msg: string, log: string) => { addLog(p, log); await savePerson(p); return { ok: false as const, msg }; };
  if (p.revoked) return fail("This access has been turned off. Please contact Dibiz.", "Blocked: revoked");
  if (p.expires && Date.now() > p.expires) return fail("This access has expired. Please contact Dibiz for a new one.", "Blocked: expired");
  if (p.lockDevice && !p.device) {
    // First device wins, even if two requests arrive at the same moment.
    p.device = (await kv.setnx(`pd:dev:${p.id}`, device!)) ? device! : await kv.get(`pd:dev:${p.id}`);
  }
  if (p.lockDevice && p.device && p.device !== device) return fail("This access is linked to another device. Please contact Dibiz.", "Blocked: different device");
  keepDevice();

  const view = unsign<View>(jar.get(VIEW_COOKIE)?.value);
  const sameSession = !!view && view.pid === p.id && view.exp > Date.now();
  if (!sameSession) {
    if (p.maxOpens && p.opens >= p.maxOpens) return fail("This access has been used the maximum number of times. Please contact Dibiz.", "Blocked: unlock limit");
    p.opens++;
    p.last = Date.now();
    addLog(p, `Opened ${deck ? "one deck" : "all decks"} via ${input.token ? "link" : "code"}`);
    await savePerson(p);
    const exp = Date.now() + (p.session ? p.session * 60e3 : 6 * 3600e3);
    jar.set(VIEW_COOKIE, sign({ pid: p.id, exp } satisfies View), cookieOpts(Math.ceil((exp - Date.now()) / 1000)));
  }
  const exp = sameSession ? view!.exp : Date.now() + (p.session ? p.session * 60e3 : 6 * 3600e3);

  const all = await getDecks();
  const ids = deck ? [deck].filter((d) => p.decks.includes(d)) : p.decks;
  const decks = ids.map((id) => all.find((d) => d.id === id)).filter(Boolean).map((d) => ({ id: d!.id, name: d!.name, embed: d!.embed }));
  return {
    ok: true,
    person: { name: p.name, code: decrypt(p.codeEnc), wm: p.wm, protect: p.protect, secondsLeft: p.session ? Math.max(0, Math.round((exp - Date.now()) / 1000)) : 0 },
    decks, direct: !!deck,
  };
}

export async function endView() {
  (await cookies()).delete(VIEW_COOKIE);
}
