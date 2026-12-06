import { cookies } from "next/headers";
import { sign, unsign } from "./crypto";

/** One admin account. ADMIN_EMAIL + ADMIN_PASSWORD_HASH live only in the server's environment. */
export const ADMIN_COOKIE = "dz_admin";
export const ADMIN_IDLE_MIN = 30;           // logged out after 30 minutes without activity
const MAX_SESSION_H = 12;                   // and always after 12 hours

type AdminSession = { e: string; iat: number; exp: number };

export const adminEmail = () => (process.env.ADMIN_EMAIL || "").trim().toLowerCase();

export function adminCookieValue() {
  const now = Date.now();
  return sign({ e: adminEmail(), iat: now, exp: now + ADMIN_IDLE_MIN * 60e3 } satisfies AdminSession);
}
export const cookieOpts = (maxAgeSec: number) => ({
  httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/", maxAge: maxAgeSec,
});

/** Valid admin session? Slides the 30-minute idle window forward when called from a route handler. */
export async function isAdmin(refresh = false) {
  const jar = await cookies();
  const s = unsign<AdminSession>(jar.get(ADMIN_COOKIE)?.value);
  const now = Date.now();
  if (!s || !adminEmail() || s.e !== adminEmail() || s.exp < now || now - s.iat > MAX_SESSION_H * 3600e3) return false;
  if (refresh) {
    try { jar.set(ADMIN_COOKIE, sign({ ...s, exp: now + ADMIN_IDLE_MIN * 60e3 }), cookieOpts(ADMIN_IDLE_MIN * 60)); } catch { /* read-only in server components */ }
  }
  return true;
}

export const unauthorized = () => Response.json({ ok: false, msg: "Please log in again." }, { status: 401 });
export const clientIp = (req: Request) => (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
