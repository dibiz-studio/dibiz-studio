// Pure helpers shared by the server (sending) and the admin screen (live preview).
import { SITE } from "@/lib/blog-shared";
import type { AdminPerson, Deck, Template } from "./data";

/** Public link for a token, e.g. https://www.dibizstudio.in/d/9BWJ3Sresq */
export const deckLink = (token: string, origin = SITE.url) => `${origin.replace(/\/$/, "")}/d/${token}`;

const fmtDate = (t: number) => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

/** Plain-text signature (used in the text version of the email and in the admin preview). */
export function signatureText(sig: Template["sig"]) {
  const lines = [
    sig.signoff,
    sig.name,
    [sig.role, sig.company].filter(Boolean).join(", "),
    [sig.phone && `M : ${sig.phone}`, sig.email].filter(Boolean).join(" | "),
    [sig.website && `Website: ${sig.website}`, sig.instagram && `Instagram: ${sig.instagram}`, sig.linkedin && `LinkedIn: ${sig.linkedin}`].filter(Boolean).join(" | "),
    sig.address,
  ].map((l) => (l || "").trim()).filter(Boolean);
  const foot = [sig.disclaimer, sig.saveTrees].map((l) => (l || "").trim()).filter(Boolean);
  return lines.join("\n") + (foot.length ? "\n\n" + foot.join("\n\n") : "");
}

type FillPerson = Pick<AdminPerson, "name" | "decks" | "tokens" | "code" | "expires">;

export const personLink = (p: FillPerson, origin?: string) => deckLink(p.decks.length > 1 ? p.tokens.all : p.tokens[p.decks[0]], origin);

export function fillTemplate(text: string, p: FillPerson, decks: Deck[], sig: Template["sig"], origin?: string) {
  const names = p.decks.map((id) => decks.find((d) => d.id === id)?.name).filter(Boolean) as string[];
  const link = personLink(p, origin);
  const vals: Record<string, string> = {
    first_name: p.name.split(/[\s·,]+/)[0], name: p.name,
    decks: names.length > 1 ? `our ${names.slice(0, -1).join(", ")} and ${names.at(-1)} presentations` : `our ${names[0] ?? ""} presentation`,
    is_are: names.length > 1 ? "are" : "is",
    link, code: p.code, expiry: p.expires ? fmtDate(p.expires) : "further notice",
    signature: signatureText(sig),
  };
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vals ? vals[k] : m));
}


/** Placeholders the admin can drop into the template. */
export const PLACEHOLDERS = ["first_name", "name", "decks", "link", "code", "expiry", "signature"];

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const href = (u: string) => (/^https?:\/\//.test(u) ? u : `https://${u}`);

/** The founder's signature as an email-safe HTML table: photo on the left, details on the right, then the notices. */
export function signatureHtml(sig: Template["sig"]) {
  const links = [
    sig.website && ["Website", sig.website],
    sig.instagram && ["Instagram", sig.instagram],
    sig.linkedin && ["LinkedIn", sig.linkedin],
  ].filter(Boolean) as [string, string][];
  const linkHtml = links.map(([l, u]) => `<a href="${esc(href(u))}" style="color:#1a73e8;text-decoration:none">${l}</a>`).join(' <span style="color:#9b938a">|</span> ');
  const details = [
    sig.name && `<strong style="font-size:15px;color:#1d1a17">${esc(sig.name)}</strong>`,
    (sig.role || sig.company) && `<strong style="color:#1d1a17">${esc([sig.role, sig.company].filter(Boolean).join(", "))}</strong>`,
    sig.phone && `M : <a href="tel:${esc(sig.phone.replace(/[^+\d]/g, ""))}" style="color:#1d1a17;text-decoration:none">${esc(sig.phone)}</a>`,
    sig.email && `<a href="mailto:${esc(sig.email)}" style="color:#1a73e8;text-decoration:none">${esc(sig.email)}</a>`,
    linkHtml,
    sig.address && esc(sig.address),
  ].filter(Boolean).join("<br>");
  const photo = sig.photo
    ? `<td style="padding:10px;vertical-align:top;width:96px"><img src="${esc(sig.photo)}" width="96" height="96" alt="${esc(sig.name)}" style="display:block;width:96px;height:96px;object-fit:cover;border-radius:4px"></td>`
    : "";
  const notes = [
    sig.disclaimer && `<p style="margin:16px 0 0;font-size:12px;line-height:1.5;color:#5d554e">${esc(sig.disclaimer)}</p>`,
    sig.saveTrees && `<p style="margin:10px 0 0;font-size:12px;line-height:1.5;color:#2e8b57">${esc(sig.saveTrees)}</p>`,
  ].filter(Boolean).join("");
  return `${sig.signoff ? `<p style="margin:24px 0 10px">${esc(sig.signoff)}</p>` : ""}<table cellpadding="0" cellspacing="0" role="presentation" style="border:1px solid #d9d4ce;border-collapse:collapse"><tr>${photo}<td style="padding:10px 14px 10px ${photo ? "4px" : "14px"};vertical-align:middle;font-size:13px;line-height:1.55;color:#3d3833">${details}</td></tr></table>${notes}`;
}

