import { isAdmin, unauthorized } from "@/lib/private-decks/auth";
import { DEFAULT_TEMPLATE, saveTemplate, type Template } from "@/lib/private-decks/data";

export async function PUT(req: Request) {
  if (!(await isAdmin(true))) return unauthorized();
  const b = (await req.json().catch(() => ({}))) as Partial<Template>;
  const str = (v: unknown, max: number) => String(v ?? "").slice(0, max);
  const sigIn = (b.sig ?? {}) as Partial<Template["sig"]>;
  const sig = Object.fromEntries(Object.keys(DEFAULT_TEMPLATE.sig).map((k) => [k, str(sigIn[k as keyof Template["sig"]], 160)])) as Template["sig"];
  const t: Template = { subject: str(b.subject, 200) || DEFAULT_TEMPLATE.subject, body: str(b.body, 6000) || DEFAULT_TEMPLATE.body, sig };
  await saveTemplate(t);
  return Response.json({ ok: true, template: t });
}
