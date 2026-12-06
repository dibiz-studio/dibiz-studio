import { isAdmin, unauthorized } from "@/lib/private-decks/auth";
import { createPerson, forAdmin, getDecks } from "@/lib/private-decks/data";

const okMail = (v: string) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req: Request) {
  if (!(await isAdmin(true))) return unauthorized();
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const name = String(b.name ?? "").trim().slice(0, 80);
  const email = String(b.email ?? "").trim().slice(0, 120);
  const known = new Set((await getDecks()).map((d) => d.id));
  const decks = Array.isArray(b.decks) ? (b.decks as unknown[]).map(String).filter((d) => known.has(d)) : [];
  const pickNum = (v: unknown, allowed: number[], d: number) => (allowed.includes(Number(v)) ? Number(v) : d);
  if (!name) return Response.json({ ok: false, msg: "Please add a name." }, { status: 400 });
  if (!okMail(email)) return Response.json({ ok: false, msg: "That email address doesn't look right." }, { status: 400 });
  if (!decks.length) return Response.json({ ok: false, msg: "Pick at least one deck." }, { status: 400 });
  const p = await createPerson({
    name, email, decks,
    days: pickNum(b.days, [0, 1, 7, 15, 30], 7),
    maxOpens: pickNum(b.maxOpens, [0, 3, 5, 10, 20], 5),
    session: pickNum(b.session, [0, 15, 30, 60], 30),
    wm: b.wm !== false, lockDevice: b.lockDevice !== false, protect: b.protect !== false,
  });
  return Response.json({ ok: true, person: forAdmin(p) });
}
