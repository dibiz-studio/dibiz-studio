import { rateLimit } from "@/lib/private-decks/store";
import { clientIp } from "@/lib/private-decks/auth";
import { addSubscriber, cleanEmail, validEmail } from "@/lib/subscribers";

export async function POST(req: Request) {
  let body: { email?: unknown; page?: unknown; company?: unknown } = {};
  try { body = await req.json(); } catch {}
  // "company" is a hidden field people never see; bots that fill it are quietly ignored.
  if (body.company) return Response.json({ ok: true });
  const email = cleanEmail(body.email);
  if (!validEmail(email)) return Response.json({ ok: false, msg: "Please enter a valid email address." }, { status: 400 });
  try {
    const wait = await rateLimit(`sub:rl:${clientIp(req)}`, 8, 3600);
    if (wait) return Response.json({ ok: false, msg: "Too many tries. Please try again later." }, { status: 429 });
    const isNew = await addSubscriber(email, String(body.page ?? ""));
    return Response.json({ ok: true, msg: isNew ? "Thanks! You're subscribed." : "You're already subscribed. Thank you!" });
  } catch {
    return Response.json({ ok: false, msg: "Something went wrong. Please try again." }, { status: 500 });
  }
}
