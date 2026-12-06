import { isAdmin, unauthorized } from "@/lib/private-decks/auth";
import { forAdmin, getDecks, getTemplate, listPeople } from "@/lib/private-decks/data";

export async function GET() {
  if (!(await isAdmin(true))) return unauthorized();
  const [people, decks, template] = await Promise.all([listPeople(), getDecks(), getTemplate()]);
  return Response.json({ ok: true, people: people.map(forAdmin), decks, template, site: process.env.NODE_ENV }, { headers: { "Cache-Control": "no-store" } });
}
