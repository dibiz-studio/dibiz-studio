import { isAdmin, unauthorized } from "@/lib/private-decks/auth";
import { getDecks, saveDecks, toEmbed } from "@/lib/private-decks/data";

export async function PUT(req: Request) {
  if (!(await isAdmin(true))) return unauthorized();
  const { id, link } = (await req.json().catch(() => ({}))) as { id?: string; link?: string };
  const decks = await getDecks();
  const d = decks.find((x) => x.id === id);
  if (!d) return Response.json({ ok: false, msg: "Deck not found." }, { status: 404 });
  const r = toEmbed(String(link ?? ""));
  if (!r.ok) return Response.json(r, { status: 400 });
  d.embed = r.url;
  await saveDecks(decks);
  return Response.json({ ok: true, decks });
}
