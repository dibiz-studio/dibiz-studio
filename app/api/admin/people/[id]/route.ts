import { isAdmin, unauthorized } from "@/lib/private-decks/auth";
import { kv } from "@/lib/private-decks/store";
import { addLog, deletePerson, forAdmin, getPerson, savePerson } from "@/lib/private-decks/data";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin(true))) return unauthorized();
  const p = await getPerson((await params).id);
  if (!p) return Response.json({ ok: false, msg: "Not found." }, { status: 404 });
  const { action, email } = (await req.json().catch(() => ({}))) as { action?: string; email?: string };
  switch (action) {
    case "extend": p.expires = Math.max(p.expires || Date.now(), Date.now()) + 7 * 864e5; addLog(p, "Admin: extended by 7 days"); break;
    case "resetOpens": p.opens = 0; addLog(p, "Admin: opens reset"); break;
    case "resetDevice": p.device = null; await kv.del(`pd:dev:${p.id}`); addLog(p, "Admin: device reset"); break;
    case "revoke": p.revoked = true; addLog(p, "Admin: revoked"); break;
    case "restore": p.revoked = false; addLog(p, "Admin: restored"); break;
    case "email": {
      const v = String(email ?? "").trim().slice(0, 120);
      if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return Response.json({ ok: false, msg: "That email address doesn't look right." }, { status: 400 });
      p.email = v; addLog(p, v ? `Admin: email set to ${v}` : "Admin: email removed"); break;
    }
    default: return Response.json({ ok: false, msg: "Unknown action." }, { status: 400 });
  }
  await savePerson(p);
  return Response.json({ ok: true, person: forAdmin(p) });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin(true))) return unauthorized();
  const p = await getPerson((await params).id);
  if (p) await deletePerson(p);
  return Response.json({ ok: true });
}
