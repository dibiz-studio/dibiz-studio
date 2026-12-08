import { kv } from "@/lib/private-decks/store";

/** Newsletter sign-ups from the site footer, kept in the same Upstash database as private decks. */
export type Subscriber = { email: string; at: number; page: string };

const ALL = "sub:all";
const key = (email: string) => `sub:e:${email}`;

export const cleanEmail = (v: unknown) => String(v ?? "").trim().toLowerCase().slice(0, 200);
export const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** Saves a sign-up. Returns false if this email was already on the list. */
export async function addSubscriber(email: string, page: string) {
  const isNew = await kv.setnx(key(email), JSON.stringify({ email, at: Date.now(), page: page.slice(0, 200) } satisfies Subscriber));
  if (isNew) await kv.sadd(ALL, email);
  return isNew;
}

export async function listSubscribers(): Promise<Subscriber[]> {
  const emails = await kv.smembers(ALL);
  const rows = await kv.mget(emails.map(key));
  return rows
    .map((r, i) => (r ? (JSON.parse(r) as Subscriber) : { email: emails[i], at: 0, page: "" }))
    .sort((a, b) => b.at - a.at);
}

export async function removeSubscriber(email: string) {
  await kv.del(key(email));
  await kv.srem(ALL, email);
}
