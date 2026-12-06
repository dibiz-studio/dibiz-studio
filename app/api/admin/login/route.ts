import { cookies } from "next/headers";
import { ADMIN_COOKIE, ADMIN_IDLE_MIN, adminCookieValue, adminEmail, clientIp, cookieOpts } from "@/lib/private-decks/auth";
import { checkPassword, sameText } from "@/lib/private-decks/crypto";
import { kv } from "@/lib/private-decks/store";

const MAX_FAILS = 5, LOCK_S = 5 * 60;

export async function POST(req: Request) {
  if (!adminEmail() || !(process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD)) return Response.json({ ok: false, msg: "Admin login isn't set up on the server yet." }, { status: 503 });
  const key = `pd:rl:admin:${clientIp(req)}`;
  const fails = Number(await kv.get(key)) || 0;
  if (fails >= MAX_FAILS) return Response.json({ ok: false, msg: `Too many attempts. Try again in ${Math.ceil(Math.max(1, await kv.ttl(key)) / 60)} min.` }, { status: 429 });

  const { email, password } = (await req.json().catch(() => ({}))) as { email?: string; password?: string };
  const ok = typeof email === "string" && typeof password === "string" && password.length <= 200 &&
    sameText(email.trim().toLowerCase(), adminEmail()) && checkPassword(password);
  if (!ok) {
    const n = await kv.incr(key);
    if (n === 1 || n >= MAX_FAILS) await kv.expire(key, LOCK_S);
    return Response.json({ ok: false, msg: n >= MAX_FAILS ? "Too many attempts. Login is locked for 5 minutes." : "Email or password is incorrect." }, { status: 401 });
  }
  await kv.del(key);
  (await cookies()).set(ADMIN_COOKIE, adminCookieValue(), cookieOpts(ADMIN_IDLE_MIN * 60));
  return Response.json({ ok: true });
}
