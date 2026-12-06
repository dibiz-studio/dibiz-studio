import { isAdmin, unauthorized } from "@/lib/private-decks/auth";
import { addLog, forAdmin, getDecks, getPerson, getTemplate, savePerson } from "@/lib/private-decks/data";
import { sendAccessEmail } from "@/lib/private-decks/email";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin(true))) return unauthorized();
  const p = await getPerson((await params).id);
  if (!p) return Response.json({ ok: false, msg: "Not found." }, { status: 404 });
  if (!p.email) return Response.json({ ok: false, msg: "Add an email address first." }, { status: 400 });
  const r = await sendAccessEmail(forAdmin(p), await getDecks(), await getTemplate());
  if (!r.ok) return Response.json(r, { status: 502 });
  p.emailed = Date.now();
  addLog(p, `Email sent to ${p.email}`);
  await savePerson(p);
  return Response.json({ ok: true, dev: "dev" in r, person: forAdmin(p) });
}
