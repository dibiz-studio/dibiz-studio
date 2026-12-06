import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomInt, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * SESSION_SECRET (32+ random characters) signs the cookies, keys the lookup hashes and encrypts
 * the stored codes/links, so a copy of the database alone reveals nothing usable.
 */
function secret() {
  const s = process.env.SESSION_SECRET || "";
  if (s.length >= 32) return s;
  if (process.env.NODE_ENV !== "production") return "dev-only-secret-change-me-dev-only-secret";
  throw new Error("SESSION_SECRET must be set (32+ characters)");
}

/** Keyed hash used as the database index for codes and link tokens. */
export const lookupHash = (v: string) => createHmac("sha256", secret()).update("lookup:" + v).digest("hex");

const aesKey = () => createHash("sha256").update("enc:" + secret()).digest();
export function encrypt(text: string) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", aesKey(), iv);
  const data = Buffer.concat([c.update(text, "utf8"), c.final()]);
  return [iv, c.getAuthTag(), data].map((b) => b.toString("base64url")).join(".");
}
export function decrypt(blob: string) {
  const [iv, tag, data] = blob.split(".").map((p) => Buffer.from(p, "base64url"));
  const d = createDecipheriv("aes-256-gcm", aesKey(), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]).toString("utf8");
}

const pick = (n: number, set: string) => Array.from({ length: n }, () => set[randomInt(set.length)]).join("");
export const newCode = () => { const s = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; return pick(4, s) + "-" + pick(4, s); };
export const newToken = () => pick(10, "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789");
export const newId = () => randomBytes(9).toString("base64url");
export const normCode = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, "");

/** Signed cookie values: base64url(JSON).signature */
export function sign(payload: object) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = createHmac("sha256", secret()).update("cookie:" + body).digest("base64url");
  return body + "." + mac;
}
export function unsign<T>(value: string | undefined | null): T | null {
  if (!value) return null;
  const [body, mac] = value.split(".");
  if (!body || !mac) return null;
  const good = createHmac("sha256", secret()).update("cookie:" + body).digest();
  const got = Buffer.from(mac, "base64url");
  if (got.length !== good.length || !timingSafeEqual(got, good)) return null;
  try { return JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T; } catch { return null; }
}

/**
 * Admin password check. ADMIN_PASSWORD_HASH looks like "scrypt:<salt>:<hash>".
 * Make one with:  node scripts/hash-admin-password.mjs "your password"
 */
export function checkPassword(password: string) {
  const stored = process.env.ADMIN_PASSWORD_HASH || "";
  // Simpler option: ADMIN_PASSWORD set directly as a Sensitive variable in Vercel (only used when no hash is set).
  if (!stored) return !!process.env.ADMIN_PASSWORD && sameText(password, process.env.ADMIN_PASSWORD);
  const [alg, salt, hash] = stored.trim().split(/[$:]/);   // "scrypt:salt:hash" (":" avoids $-expansion in .env files)
  if (alg !== "scrypt" || !salt || !hash) return false;
  const want = Buffer.from(hash, "base64url");
  const got = scryptSync(password, Buffer.from(salt, "base64url"), want.length, { N: 16384, r: 8, p: 1 });
  return got.length === want.length && timingSafeEqual(got, want);
}
export function sameText(a: string, b: string) {
  const x = createHash("sha256").update(a).digest(), y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}
