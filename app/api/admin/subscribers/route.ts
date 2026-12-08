import { isAdmin, unauthorized } from "@/lib/private-decks/auth";
import { cleanEmail, listSubscribers, removeSubscriber } from "@/lib/subscribers";

const csvCell = (v: string) => `"${v.replace(/"/g, '""')}"`;

export async function GET(req: Request) {
  if (!(await isAdmin(true))) return unauthorized();
  const subs = await listSubscribers();
  if (new URL(req.url).searchParams.get("format") === "csv") {
    const lines = ["email,subscribed_at,page", ...subs.map((s) => [s.email, s.at ? new Date(s.at).toISOString() : "", s.page].map(csvCell).join(","))];
    return new Response(lines.join("\n"), {
      headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="dibiz-subscribers.csv"', "Cache-Control": "no-store" },
    });
  }
  return Response.json({ ok: true, subscribers: subs }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(req: Request) {
  if (!(await isAdmin(true))) return unauthorized();
  const email = cleanEmail(new URL(req.url).searchParams.get("email"));
  if (!email) return Response.json({ ok: false, msg: "No email given." }, { status: 400 });
  await removeSubscriber(email);
  return Response.json({ ok: true });
}
