import { verifyAccess } from "@/lib/private-decks/access";
import { clientIp } from "@/lib/private-decks/auth";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { token?: unknown; code?: unknown };
  const token = typeof body.token === "string" ? body.token.slice(0, 40) : undefined;
  const code = typeof body.code === "string" ? body.code.slice(0, 20) : undefined;
  if (!token && !code) return Response.json({ ok: false, msg: "Please enter your access code." }, { status: 400 });
  try {
    const r = await verifyAccess({ token, code }, clientIp(req));
    return Response.json(r, { status: r.ok ? 200 : 403, headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[private-decks] verify", e);
    return Response.json({ ok: false, msg: "Something went wrong. Please try again in a minute." }, { status: 500 });
  }
}
