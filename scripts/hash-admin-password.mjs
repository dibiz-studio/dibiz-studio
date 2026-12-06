// Makes the ADMIN_PASSWORD_HASH value for Vercel. The password itself is never stored anywhere.
// Usage:  node scripts/hash-admin-password.mjs
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((r) => rl.question(q, r));
const pw = process.argv[2] ?? (await ask("New admin password (12+ characters): "));
rl.close();
if (!pw || pw.length < 12) { console.error("Please use at least 12 characters."); process.exit(1); }
const salt = randomBytes(16);
const hash = scryptSync(pw, salt, 32, { N: 16384, r: 8, p: 1 });
console.log("\nADMIN_PASSWORD_HASH=" + `scrypt:${salt.toString("base64url")}:${hash.toString("base64url")}`);
console.log("SESSION_SECRET=" + randomBytes(32).toString("base64url"));
