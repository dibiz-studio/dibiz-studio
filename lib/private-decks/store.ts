
/**
 * Tiny key-value store for private decks.
 * Production: Upstash Redis over its REST API (add "Upstash for Redis" to the Vercel project;
 * it sets KV_REST_API_URL / KV_REST_API_TOKEN). No extra npm package is needed.
 * Local development without those variables: an in-memory store, so the pages can be tried out.
 */

type Cmd = (string | number)[];

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const useMemory = !URL_ || !TOKEN;

if (useMemory && process.env.NODE_ENV === "production") {
  console.error("[private-decks] KV_REST_API_URL / KV_REST_API_TOKEN are not set. Private decks will not work.");
}

// ---- in-memory fallback (development only) ----
type Mem = { kv: Map<string, string>; sets: Map<string, Set<string>>; exp: Map<string, number> };
const g = globalThis as unknown as { __pdMem?: Mem };
const mem: Mem = (g.__pdMem ??= { kv: new Map(), sets: new Map(), exp: new Map() });
function alive(k: string) {
  const e = mem.exp.get(k);
  if (e && e < Date.now()) { mem.kv.delete(k); mem.exp.delete(k); return false; }
  return mem.kv.has(k);
}
function memRun(c: Cmd): unknown {
  const [op, k, ...a] = c.map(String);
  switch (op.toUpperCase()) {
    case "GET": return alive(k) ? mem.kv.get(k)! : null;
    case "SET": if (a.some((x) => x.toUpperCase() === "NX") && alive(k)) return null; mem.kv.set(k, a[0]); mem.exp.delete(k); if (a[1]?.toUpperCase() === "EX") mem.exp.set(k, Date.now() + Number(a[2]) * 1000); return "OK";
    case "DEL": { const had = mem.kv.delete(k) || mem.sets.delete(k); mem.exp.delete(k); return had ? 1 : 0; }
    case "INCR": { const v = (alive(k) ? Number(mem.kv.get(k)) : 0) + 1; mem.kv.set(k, String(v)); return v; }
    case "EXPIRE": if (mem.kv.has(k)) mem.exp.set(k, Date.now() + Number(a[0]) * 1000); return 1;
    case "TTL": { const e = mem.exp.get(k); return e ? Math.ceil((e - Date.now()) / 1000) : -1; }
    case "SADD": { const s = mem.sets.get(k) ?? new Set(); a.forEach((x) => s.add(x)); mem.sets.set(k, s); return a.length; }
    case "SREM": { const s = mem.sets.get(k); a.forEach((x) => s?.delete(x)); return a.length; }
    case "SMEMBERS": return [...(mem.sets.get(k) ?? [])];
    case "MGET": return [k, ...a].map((x) => (alive(x) ? mem.kv.get(x)! : null));
    default: throw new Error("Unsupported command " + op);
  }
}

async function run<T = unknown>(c: Cmd): Promise<T> {
  if (useMemory) {
    if (process.env.NODE_ENV === "production") throw new Error("Storage is not configured");
    return memRun(c) as T;
  }
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(c),
    cache: "no-store",
  });
  const j = (await r.json()) as { result?: T; error?: string };
  if (!r.ok || j.error) throw new Error("Storage error: " + (j.error || r.status));
  return j.result as T;
}

export const kv = {
  get: (k: string) => run<string | null>(["GET", k]),
  set: (k: string, v: string, exSeconds?: number) => run(exSeconds ? ["SET", k, v, "EX", exSeconds] : ["SET", k, v]),
  /** Set only if the key doesn't exist yet. true = this call won. */
  setnx: async (k: string, v: string) => (await run<string | null>(["SET", k, v, "NX"])) === "OK",
  del: (k: string) => run(["DEL", k]),
  incr: (k: string) => run<number>(["INCR", k]),
  expire: (k: string, s: number) => run(["EXPIRE", k, s]),
  ttl: (k: string) => run<number>(["TTL", k]),
  sadd: (k: string, v: string) => run(["SADD", k, v]),
  srem: (k: string, v: string) => run(["SREM", k, v]),
  smembers: (k: string) => run<string[]>(["SMEMBERS", k]),
  mget: (keys: string[]) => (keys.length ? run<(string | null)[]>(["MGET", ...keys]) : Promise.resolve([])),
  async getJSON<T>(k: string): Promise<T | null> { const v = await this.get(k); return v ? (JSON.parse(v) as T) : null; },
  setJSON: (k: string, v: unknown) => run(["SET", k, JSON.stringify(v)]),
};

/** Counts attempts under `key`; returns seconds left on a lock, or 0 when allowed. */
export async function rateLimit(key: string, max: number, windowSeconds: number) {
  const n = await kv.incr(key);
  if (n === 1) await kv.expire(key, windowSeconds);
  if (n > max) return Math.max(1, await kv.ttl(key));
  return 0;
}
