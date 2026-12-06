import type { AdminPerson, Deck, Template } from "./data";
import { esc, fillTemplate, personLink, signatureHtml, signatureText } from "./fill";


/** Same words as the plain-text version, with the link as a button and the founder's signature. */
export function toHtml(body: string, link: string, sig: Template["sig"]) {
  const sigText = signatureText(sig);
  const [main] = sigText ? body.split(sigText) : [body];
  const paras = main.trim().split(/\n{2,}/).map((para) => {
    if (para.includes(link)) {
      const label = para.replace(link, "").trim();
      return `${label ? `<p style="margin:0 0 8px">${esc(label)}</p>` : ""}<p style="margin:0 0 20px"><a href="${esc(link)}" style="display:inline-block;background:#f58327;color:#1a0d02;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:999px">Open presentation</a><br><span style="font-size:12px;color:#8a8178">${esc(link)}</span></p>`;
    }
    return `<p style="margin:0 0 16px">${esc(para).replace(/\n/g, "<br>")}</p>`;
  }).join("");
  const sigHtml = body.includes(sigText) ? signatureHtml(sig) : "";
  return `<!doctype html><html><body style="margin:0;background:#f4f1ed;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#1d1a17">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;padding:28px 26px;font-size:15px;line-height:1.6">${paras}${sigHtml}</div>
<p style="max-width:560px;margin:14px auto 0;font-size:11px;color:#9b938a;text-align:center">This link is private. Please don't forward it.</p>
</body></html>`;
}

export async function sendAccessEmail(p: AdminPerson, decks: Deck[], tpl: Template) {
  const subject = fillTemplate(tpl.subject, p, decks, tpl.sig);
  const text = fillTemplate(tpl.body, p, decks, tpl.sig);
  const link = personLink(p);
  const html = toHtml(text, link, tpl.sig);
  const key = process.env.RESEND_API_KEY, from = process.env.EMAIL_FROM;
  if (!key || !from) {
    if (process.env.NODE_ENV !== "production") { console.log("[private-decks] email (dev, not sent)\n", subject, "\n", text); return { ok: true as const, dev: true }; }
    return { ok: false as const, msg: "Email isn't set up yet (RESEND_API_KEY and EMAIL_FROM)." };
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [p.email], subject, text, html, reply_to: process.env.EMAIL_REPLY_TO || tpl.sig.email || undefined }),
  });
  if (!r.ok) {
    const j = (await r.json().catch(() => ({}))) as { message?: string };
    return { ok: false as const, msg: "The email could not be sent" + (j.message ? `: ${j.message}` : ".") };
  }
  return { ok: true as const };
}
