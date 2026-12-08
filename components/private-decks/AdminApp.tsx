"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { AdminPerson, Deck, Template } from "@/lib/private-decks/data";
import { deckLink, fillTemplate, PLACEHOLDERS, signatureHtml, signatureText } from "@/lib/private-decks/fill";

type Data = { people: AdminPerson[]; decks: Deck[]; template: Template };
type Dialog =
  | { kind: "give" }
  | { kind: "created"; p: AdminPerson }
  | { kind: "email"; p: AdminPerson; then?: "send" }
  | { kind: "confirm"; title: string; text: string; yes: string; run: () => void };

const DAY = 864e5;
const fmt = (t: number) => (t ? new Date(t).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "—");
const fmtDate = (t: number) => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const okMail = (v: string) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const SIG_FIELDS: [keyof Template["sig"], string][] = [["signoff", "Sign-off"], ["name", "Name"], ["role", "Title"], ["company", "Company (optional)"], ["phone", "Mobile"], ["email", "Email (optional)"], ["website", "Website link"], ["instagram", "Instagram link"], ["linkedin", "LinkedIn link"], ["address", "City / address"], ["photo", "Photo link"], ["saveTrees", "Save trees line"]];

async function api<T = Record<string, unknown>>(url: string, method = "GET", body?: unknown): Promise<T & { ok: boolean; msg?: string; status: number }> {
  const r = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined, cache: "no-store" });
  const j = await r.json().catch(() => ({ ok: false, msg: "Something went wrong." }));
  return { ...j, status: r.status };
}

export default function AdminApp({ authed }: { authed: boolean }) {
  const [inside, setInside] = useState(authed);
  return inside ? <Dashboard onLogout={() => setInside(false)} /> : <Login onIn={() => setInside(true)} />;
}

function Login({ onIn }: { onIn: () => void }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const pw = useRef<HTMLInputElement>(null);
  return (
    <section className="login"><div className="card">
      <div className="logo" style={{ fontSize: 18 }}><i style={{ width: 30, height: 30, fontSize: 13 }}>db</i>Dibiz Admin</div>
      <h1 style={{ font: "700 20px var(--disp)", margin: "18px 0 6px" }}>Admin login</h1>
      <p className="hint" style={{ margin: "0 0 16px" }}>For the Dibiz team only.</p>
      <form autoComplete="on" onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setBusy(true); setErr("");
        const r = await api("/api/admin/login", "POST", { email: f.get("email"), password: f.get("password") }).catch(() => ({ ok: false, msg: "Couldn't connect." }));
        setBusy(false);
        if (r.ok) onIn(); else { setErr(r.msg || "Login failed."); if (pw.current) pw.current.value = ""; }
      }}>
        <label className="l" htmlFor="aem">Email</label>
        <input className="inp" id="aem" name="email" type="email" autoComplete="username" required autoFocus style={{ marginBottom: 12 }} />
        <label className="l" htmlFor="apw">Password</label>
        <input className="inp" id="apw" name="password" type="password" autoComplete="current-password" required ref={pw} />
        <p className="err" role="alert">{err}</p>
        <button className="btn or" style={{ width: "100%", minHeight: 46 }} disabled={busy}>{busy ? "Checking…" : "Log in"}</button>
      </form>
    </div></section>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [data, setData] = useState<Data | null>(null);
  const [tab, setTab] = useState<"people" | "decks" | "email" | "subscribers">("people");
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [toastMsg, setToast] = useState("");
  const [origin, setOrigin] = useState("");
  const toastT = useRef<ReturnType<typeof setTimeout>>(undefined);

  const toast = useCallback((m: string) => { setToast(m); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToast(""), 2600); }, []);
  /** Every call goes through here: a 401 (session over) sends you back to the login. */
  const call = useCallback(async <T,>(url: string, method?: string, body?: unknown) => {
    const r = await api<T>(url, method, body);
    if (r.status === 401) { onLogout(); throw new Error("401"); }
    return r;
  }, [onLogout]);

  useEffect(() => {
    call<Data>("/api/admin/data").then((r) => {
      if (r.ok) { setOrigin(window.location.origin); setData({ people: r.people, decks: r.decks, template: r.template }); }
    }, () => {});
  }, [call]);

  const putPerson = (p: AdminPerson) => setData((d) => d && { ...d, people: d.people.map((x) => (x.id === p.id ? p : x)) });
  const copy = async (t: string, m: string) => { try { await navigator.clipboard.writeText(t); toast(m); } catch { toast("Couldn't copy. Please copy it by hand."); } };

  const sendEmail = async (p: AdminPerson) => {
    if (!p.email) { setDialog({ kind: "email", p, then: "send" }); return; }
    toast("Sending…");
    const r = await call<{ person: AdminPerson; dev?: boolean }>(`/api/admin/people/${p.id}/email`, "POST").catch(() => null);
    if (!r) return;
    if (!r.ok) return toast(r.msg || "The email could not be sent.");
    putPerson(r.person);
    toast(r.dev ? "Dev mode: email printed in the server log" : `Email sent to ${p.email}`);
  };
  const act = async (p: AdminPerson, action: string, msg: string, extra?: object) => {
    const r = await call<{ person: AdminPerson }>(`/api/admin/people/${p.id}`, "PATCH", { action, ...extra }).catch(() => null);
    if (!r) return null;
    if (!r.ok) { toast(r.msg || "Something went wrong."); return null; }
    putPerson(r.person); toast(msg); return r.person;
  };

  if (!data) return <section className="login"><p className="hint">Loading…</p></section>;
  const { people, decks, template } = data;
  const active = people.filter((p) => p.status[0] === "Active").length;

  return (
    <section className="adm"><div className="wrap">
      <div className="ahead">
        <div><div className="hint">Dibiz · Private decks</div><h1>Admin</h1></div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn ghost" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); onLogout(); }}>Log out</button>
          <button className="btn or" onClick={() => setDialog({ kind: "give" })}>+ Give access</button>
        </div>
      </div>
      <div className="stats">
        <div className="card"><b>{people.length}</b><span>People</span></div>
        <div className="card"><b>{active}</b><span>Active</span></div>
        <div className="card"><b>{people.reduce((a, p) => a + p.opens, 0)}</b><span>Total opens</span></div>
        <div className="card"><b>{decks.filter((d) => d.embed).length}/{decks.length}</b><span>Decks connected</span></div>
      </div>
      <div className="tabs" role="tablist">
        {(["people", "decks", "email", "subscribers"] as const).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t === "people" ? "People" : t === "decks" ? "Decks" : t === "email" ? "Email template" : "Subscribers"}</button>
        ))}
      </div>

      {tab === "people" && (people.length === 0
        ? <div className="card" style={{ padding: 30, textAlign: "center" }}><p style={{ margin: "0 0 14px" }}>No one has access yet.</p><button className="btn or" onClick={() => setDialog({ kind: "give" })}>+ Give access</button></div>
        : people.map((p) => <PersonCard key={p.id} p={p} decks={decks} origin={origin} copy={copy} sendEmail={sendEmail} act={act}
            editEmail={() => setDialog({ kind: "email", p })}
            remove={() => setDialog({ kind: "confirm", title: `Delete ${p.name}?`, text: "Their code and links will stop working straight away.", yes: "Delete", run: async () => {
              const r = await call(`/api/admin/people/${p.id}`, "DELETE").catch(() => null);
              if (r?.ok) { setData((d) => d && { ...d, people: d.people.filter((x) => x.id !== p.id) }); toast("Deleted"); }
            } })} />))}

      {tab === "decks" && <DecksPane decks={decks} call={call} onSaved={(ds) => { setData((d) => d && { ...d, decks: ds }); toast("Canva embed saved"); }} />}

      {tab === "subscribers" && <SubscribersPane call={call} toast={toast} copy={copy} />}

      {tab === "email" && <EmailPane template={template} decks={decks} sample={people[0]} origin={origin} call={call}
        onSaved={(t) => { setData((d) => d && { ...d, template: t }); toast("Template and signature saved"); }} toast={toast} />}
    </div>

    {dialog && (
      <div className="modal" onClick={(e) => { if (e.target === e.currentTarget) setDialog(null); }}>
        <div className="card" role="dialog" aria-modal="true">
          {dialog.kind === "give" && <GiveForm decks={decks} onCancel={() => setDialog(null)} onCreate={async (body) => {
            const r = await call<{ person: AdminPerson }>("/api/admin/people", "POST", body).catch(() => null);
            if (!r) return;
            if (!r.ok) return toast(r.msg || "Couldn't create.");
            setData((d) => d && { ...d, people: [r.person, ...d.people] });
            setTab("people"); setDialog({ kind: "created", p: r.person });
          }} />}
          {dialog.kind === "created" && <Created p={dialog.p} decks={decks} origin={origin} copy={copy} done={() => setDialog(null)} mail={() => { setDialog(null); sendEmail(dialog.p); }} />}
          {dialog.kind === "email" && <EmailAsk p={dialog.p} onCancel={() => setDialog(null)} onSave={async (v) => {
            if (!okMail(v)) return toast("That email address doesn't look right");
            const np = await act(dialog.p, "email", v ? "Email saved" : "Email removed", { email: v });
            setDialog(null);
            if (np && v && dialog.then === "send") sendEmail(np);
          }} />}
          {dialog.kind === "confirm" && <>
            <h2 className="mtitle">{dialog.title}</h2>
            <p className="hint" style={{ margin: "0 0 16px" }}>{dialog.text}</p>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="btn ghost" onClick={() => setDialog(null)}>Cancel</button>
              <button className="btn bad" onClick={() => { dialog.run(); setDialog(null); }}>{dialog.yes}</button>
            </div>
          </>}
        </div>
      </div>
    )}
    {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </section>
  );
}

function PersonCard({ p, decks, origin, copy, sendEmail, act, editEmail, remove }: {
  p: AdminPerson; decks: Deck[]; origin: string; copy: (t: string, m: string) => void; sendEmail: (p: AdminPerson) => void;
  act: (p: AdminPerson, a: string, m: string) => Promise<AdminPerson | null>; editEmail: () => void; remove: () => void;
}) {
  const [logOpen, setLogOpen] = useState(false);
  const [s, c] = p.status;
  const exp = p.expires ? `${s === "Expired" ? "Expired" : "Expires"} ${fmtDate(p.expires)}` : "Never expires";
  const rows: [string, string][] = [...(p.decks.length > 1 ? [["all", "All decks"] as [string, string]] : []), ...p.decks.map((id) => [id, decks.find((d) => d.id === id)?.name || id] as [string, string])];
  return (
    <div className="card person">
      <div className="ptop">
        <h3>{p.name}</h3>
        <span className={`pill ${c}`}><span className="dot" />{s}</span>
        <span className="codebox">{p.code}</span>
        <button className="btn sm" onClick={() => copy(p.code, "Code copied")}>Copy code</button>
        <button className="btn sm or sendmail" onClick={() => sendEmail(p)}>✉ Send email</button>
      </div>
      <div className="meta">
        <span>Email: <b>{p.email || "not added"}</b> <button className="linkbtn" onClick={editEmail}>{p.email ? "change" : "add"}</button></span>
        <span>Last email: <b>{fmt(p.emailed)}</b></span>
        <span>{exp}</span>
        <span>Opens: <b>{p.opens}{p.maxOpens ? ` / ${p.maxOpens}` : ""}</b></span>
        <span>Last opened: <b>{fmt(p.last)}</b></span>
        <span>Session: <b>{p.session ? `${p.session} min` : "No limit"}</b></span>
        <span>Device lock: <b>{p.lockDevice ? (p.device ? "Locked" : "On (first device)") : "Off"}</b></span>
        <span>Watermark: <b>{p.wm ? "On" : "Off"}</b></span>
      </div>
      <div className="links">
        {rows.map(([k, n]) => p.tokens[k] && (
          <div className="lrow" key={k}>
            <span>{n}</span><code>{deckLink(p.tokens[k], origin)}</code>
            <button className="btn sm" onClick={() => copy(deckLink(p.tokens[k], origin), "Link copied")}>Copy link</button>
            <a className="btn sm ghost" href={`/d/${p.tokens[k]}`} target="_blank" rel="noopener noreferrer">Test</a>
          </div>
        ))}
      </div>
      <div className="acts">
        <button className="btn sm" onClick={() => act(p, "extend", "Extended by 7 days")}>+7 days</button>
        <button className="btn sm" onClick={() => act(p, "resetOpens", "Opens reset")}>Reset opens</button>
        <button className="btn sm" disabled={!p.device} onClick={() => act(p, "resetDevice", "Device reset")}>Reset device</button>
        <button className={`btn sm ${p.revoked ? "" : "bad"}`} onClick={() => act(p, p.revoked ? "restore" : "revoke", p.revoked ? "Access restored" : "Access revoked")}>{p.revoked ? "Restore" : "Revoke"}</button>
        <button className="btn sm ghost" onClick={() => setLogOpen((v) => !v)}>Activity ({p.log.length})</button>
        <button className="btn sm ghost bad" onClick={remove}>Delete</button>
      </div>
      {logOpen && <div className="log">{p.log.length ? p.log.map((l, i) => <div key={i}>{fmt(l.t)} — {l.msg}</div>) : "No activity yet."}</div>}
    </div>
  );
}

const Sel = ({ id, label, opts, def }: { id: string; label: string; opts: [number, string][]; def: number }) => (
  <div><label className="l" htmlFor={id}>{label}</label><select className="inp" id={id} name={id} defaultValue={def}>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></div>
);
type GiveBody = { name: string; email: string; decks: string[]; days: number; maxOpens: number; session: number; wm: boolean; lockDevice: boolean; protect: boolean };
function GiveForm({ decks, onCancel, onCreate }: { decks: Deck[]; onCancel: () => void; onCreate: (b: GiveBody) => Promise<unknown> }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <form className="form" style={{ padding: 0 }} onSubmit={async (e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const dks = f.getAll("dk").map(String);
      if (!dks.length) return setErr("Pick at least one deck.");
      const email = String(f.get("email") || "").trim();
      if (!okMail(email)) return setErr("That email address doesn't look right.");
      setBusy(true);
      await onCreate({ name: String(f.get("name") || "").trim(), email, decks: dks, days: +f.get("days")!, maxOpens: +f.get("maxOpens")!, session: +f.get("session")!, wm: f.has("wm"), lockDevice: f.has("lock"), protect: f.has("protect") });
      setBusy(false);
    }}>
      <h2 className="mtitle">Give access</h2>
      <div className="grid2" style={{ marginBottom: 14 }}>
        <div><label className="l" htmlFor="pn">Name (person or brand)</label><input className="inp" id="pn" name="name" required autoFocus placeholder="e.g. Riya, XYZ Brand" maxLength={80} /></div>
        <div><label className="l" htmlFor="pm">Email</label><input className="inp" id="pm" name="email" type="email" placeholder="riya@brand.com" /></div>
      </div>
      <div style={{ marginBottom: 14 }}><span className="l">Decks</span>
        <div className="chk">{decks.map((d) => <label key={d.id}><input type="checkbox" name="dk" value={d.id} defaultChecked />{d.name}</label>)}</div>
      </div>
      <div className="grid2" style={{ marginBottom: 14 }}>
        <Sel id="days" label="Expires" def={7} opts={[[1, "In 1 day"], [7, "In 7 days"], [15, "In 15 days"], [30, "In 30 days"], [0, "Never"]]} />
        <Sel id="maxOpens" label="Max opens" def={5} opts={[[0, "No limit"], [3, "3"], [5, "5"], [10, "10"], [20, "20"]]} />
        <Sel id="session" label="Viewing session" def={30} opts={[[0, "No limit"], [15, "15 minutes"], [30, "30 minutes"], [60, "60 minutes"]]} />
      </div>
      <div style={{ marginBottom: 12 }}><span className="l">Protection</span>
        <div className="chk">
          <label><input type="checkbox" name="wm" defaultChecked />Watermark</label>
          <label><input type="checkbox" name="lock" defaultChecked />Lock to first device</label>
          <label><input type="checkbox" name="protect" defaultChecked />Block print / copy / save</label>
        </div>
      </div>
      <p className="err" role="alert">{err}</p>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
        <button className="btn or" disabled={busy}>{busy ? "Creating…" : "Create access"}</button>
      </div>
    </form>
  );
}

function Created({ p, decks, origin, copy, done, mail }: { p: AdminPerson; decks: Deck[]; origin: string; copy: (t: string, m: string) => void; done: () => void; mail: () => void }) {
  const rows: [string, string][] = [...p.decks.map((id) => [id, decks.find((d) => d.id === id)?.name || id] as [string, string]), ...(p.decks.length > 1 ? [["all", "All decks"] as [string, string]] : [])];
  return <>
    <h2 className="mtitle">Access ready for {p.name}</h2>
    <p className="hint" style={{ margin: "0 0 14px" }}>Send the link (opens straight away) or the code. You can find both again on their card.</p>
    <div className="lrow" style={{ marginBottom: 8 }}><span>Code</span><code style={{ color: "var(--ink)", letterSpacing: ".12em", fontSize: 15 }}>{p.code}</code><button className="btn sm" onClick={() => copy(p.code, "Code copied")}>Copy</button></div>
    {rows.map(([k, n]) => <div className="lrow" key={k} style={{ marginBottom: 8 }}><span>{n}</span><code>{deckLink(p.tokens[k], origin)}</code><button className="btn sm" onClick={() => copy(deckLink(p.tokens[k], origin), "Link copied")}>Copy link</button></div>)}
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
      <button className="btn" onClick={done}>Done</button>
      <button className="btn or" onClick={mail}>✉ {p.email ? `Email it to ${p.email}` : "Email it now"}</button>
    </div>
  </>;
}

function EmailAsk({ p, onCancel, onSave }: { p: AdminPerson; onCancel: () => void; onSave: (v: string) => void }) {
  const [v, setV] = useState(p.email || "");
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(v.trim()); }}>
      <h2 className="mtitle">Email for {p.name}</h2>
      <label className="l" htmlFor="ae">Email address</label>
      <input className="inp" id="ae" type="email" autoFocus value={v} onChange={(e) => setV(e.target.value)} placeholder="name@brand.com" />
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 16 }}>
        <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
        <button className="btn or">Save</button>
      </div>
    </form>
  );
}

type Sub = { email: string; at: number; page: string };
/** Emails people left in the website footer's Subscribe box. */
function SubscribersPane({ call, toast, copy }: { call: <T>(u: string, m?: string, b?: unknown) => Promise<T & { ok: boolean; msg?: string }>; toast: (m: string) => void; copy: (t: string, m: string) => void }) {
  const [subs, setSubs] = useState<Sub[] | null>(null);
  useEffect(() => {
    call<{ subscribers: Sub[] }>("/api/admin/subscribers").then((r) => setSubs(r.ok ? r.subscribers : []), () => {});
  }, [call]);
  if (!subs) return <p className="hint">Loading…</p>;
  const remove = async (email: string) => {
    const r = await call(`/api/admin/subscribers?email=${encodeURIComponent(email)}`, "DELETE").catch(() => null);
    if (r?.ok) { setSubs((s) => s && s.filter((x) => x.email !== email)); toast("Removed"); }
  };
  return <>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 14 }}>
      <b style={{ marginRight: "auto" }}>{subs.length} {subs.length === 1 ? "subscriber" : "subscribers"}</b>
      <button className="btn sm" disabled={!subs.length} onClick={() => copy(subs.map((s) => s.email).join(", "), "All emails copied")}>Copy all emails</button>
      <a className="btn sm or" href="/api/admin/subscribers?format=csv">Download CSV</a>
    </div>
    {subs.length === 0
      ? <div className="card" style={{ padding: 30, textAlign: "center" }}><p style={{ margin: 0 }}>No subscribers yet. Emails entered in the website footer will show up here.</p></div>
      : <div className="card" style={{ padding: "6px 16px" }}>
          {subs.map((s) => (
            <div key={s.email} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
              <span style={{ fontWeight: 600, flex: "1 1 220px", wordBreak: "break-all" }}>{s.email}</span>
              <span className="hint">{fmt(s.at)}{s.page ? ` · ${s.page}` : ""}</span>
              <button className="btn sm ghost bad" onClick={() => remove(s.email)}>Remove</button>
            </div>
          ))}
        </div>}
  </>;
}

function DecksPane({ decks, call, onSaved }: { decks: Deck[]; call: <T>(u: string, m?: string, b?: unknown) => Promise<T & { ok: boolean; msg?: string }>; onSaved: (d: Deck[]) => void }) {
  return <>
    {decks.map((d) => <DeckCard key={d.id} d={d} call={call} onSaved={onSaved} />)}
    <div className="hint" style={{ marginTop: 6 }}>
      <b>How to connect a deck (10 seconds):</b> open its canva.link in your browser, wait for the presentation to load, copy the full address from the address bar (canva.com/design/…), paste it above and press “Use Canva embed”. Canva&apos;s Embed link (Share → See all → Embed) also works. In Canva, keep sharing set to “Anyone with the link can view”. Clients never see this link; they only see their coded dibizstudio.in/d/… link.
    </div>
  </>;
}
function DeckCard({ d, call, onSaved }: { d: Deck; call: <T>(u: string, m?: string, b?: unknown) => Promise<T & { ok: boolean; msg?: string }>; onSaved: (d: Deck[]) => void }) {
  const [v, setV] = useState(d.embed);
  const [msg, setMsg] = useState("");
  return (
    <div className="card deck">
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <h3>{d.name}</h3>
        <span className={`pill ${d.embed ? "ok" : "warn"}`}><span className="dot" />{d.embed ? "Canva embed connected" : "Canva embed needed"}</span>
      </div>
      <div className="hint" style={{ marginTop: 4 }}>Original Canva link (admin only, never shown to clients): <a href={d.original} target="_blank" rel="noopener noreferrer">{d.original}</a></div>
      <div className="row">
        <input className="inp" placeholder="Paste canva.com/design/… link or embed code" value={v} onChange={(e) => setV(e.target.value)} />
        <button className="btn" onClick={async () => {
          setMsg("");
          const r = await call<{ decks: Deck[] }>("/api/admin/decks", "PUT", { id: d.id, link: v }).catch(() => null);
          if (!r) return;
          if (!r.ok) return setMsg(r.msg || "Couldn't save.");
          const nd = r.decks.find((x) => x.id === d.id); if (nd) setV(nd.embed);
          onSaved(r.decks);
        }}>Use Canva embed</button>
      </div>
      {msg && <div className="err">{msg}</div>}
    </div>
  );
}

function EmailPane({ template, decks, sample, origin, call, onSaved, toast }: {
  template: Template; decks: Deck[]; sample?: AdminPerson; origin: string;
  call: <T>(u: string, m?: string, b?: unknown) => Promise<T & { ok: boolean; msg?: string }>; onSaved: (t: Template) => void; toast: (m: string) => void;
}) {
  const [t, setT] = useState<Template>(template);
  const body = useRef<HTMLTextAreaElement>(null);
  const [weekOut] = useState(() => Date.now() + 7 * DAY);
  const demo = sample ?? { name: "Riya · XYZ Brand", email: "client@brand.com", code: "K7QM-X2PD", decks: decks.map((d) => d.id), tokens: Object.fromEntries([["all", "DEN7sskgFG"], ...decks.map((d, i) => [d.id, ["9BWJ3Sresq", "7ECFLBsB9c"][i] ?? "Xa1b2c3d4e"])]), expires: weekOut };
  const subj = fillTemplate(t.subject, demo, decks, t.sig, origin || undefined);
  const text = fillTemplate(t.body, demo, decks, t.sig, origin || undefined);
  const sigText = signatureText(t.sig);
  const hasSig = !!sigText && text.includes(sigText);
  const parts = (hasSig ? text.replace(sigText, "") : text).trimEnd().split(/(https?:\/\/\S+\/d\/[A-Za-z0-9]+)/g);
  const insert = (k: string) => {
    const el = body.current; if (!el) return;
    const tok = `{${k}}`, i = el.selectionStart ?? el.value.length, j = el.selectionEnd ?? i;
    const nb = el.value.slice(0, i) + tok + el.value.slice(j);
    setT({ ...t, body: nb });
    requestAnimationFrame(() => { el.focus(); el.selectionStart = el.selectionEnd = i + tok.length; });
  };
  return (
    <div className="tplgrid">
      <div className="card form">
        <h2>Email template</h2>
        <p className="hint" style={{ margin: "-8px 0 14px" }}>Write it once. Every “Send email” fills in the person&apos;s name, their own link, code and expiry.</p>
        <label className="l" htmlFor="ts">Subject</label>
        <input className="inp" id="ts" value={t.subject} onChange={(e) => setT({ ...t, subject: e.target.value })} />
        <div style={{ marginTop: 14 }}>
          <label className="l" htmlFor="tb">Message</label>
          <div className="phs">{PLACEHOLDERS.map((k) => <button type="button" key={k} onClick={() => insert(k)}>{`{${k}}`}</button>)}</div>
          <textarea className="inp" id="tb" ref={body} value={t.body} onChange={(e) => setT({ ...t, body: e.target.value })} />
        </div>
        <h2 style={{ margin: "22px 0 4px" }}>Email signature</h2>
        <p className="hint" style={{ margin: "0 0 12px" }}>Added wherever {"{signature}"} is in the message. Leave a line empty to hide it.</p>
        <div className="grid2">
          {SIG_FIELDS.map(([k, l]) => <div key={k}><label className="l" htmlFor={`sg-${k}`}>{l}</label><input className="inp" id={`sg-${k}`} value={t.sig[k] ?? ""} onChange={(e) => setT({ ...t, sig: { ...t.sig, [k]: e.target.value } })} /></div>)}
          <div style={{ gridColumn: "1 / -1" }}><label className="l" htmlFor="sg-disclaimer">Confidentiality note</label><textarea className="inp" id="sg-disclaimer" style={{ minHeight: 80 }} value={t.sig.disclaimer ?? ""} onChange={(e) => setT({ ...t, sig: { ...t.sig, disclaimer: e.target.value } })} /></div>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 16, flexWrap: "wrap" }}>
          <button className="btn ghost" onClick={() => { setT(template); toast("Unsaved changes discarded"); }}>Undo changes</button>
          <button className="btn or" onClick={async () => {
            const r = await call<{ template: Template }>("/api/admin/template", "PUT", t).catch(() => null);
            if (!r) return;
            if (!r.ok) return toast(r.msg || "Couldn't save.");
            setT(r.template); onSaved(r.template);
          }}>Save template</button>
        </div>
      </div>
      <div>
        <span className="l">Preview{sample ? ` (for ${sample.name})` : ""}</span>
        <div className="mail">
          <div className="mh">To: <b>{demo.email || "client@brand.com"}</b><br />Subject: <b>{subj}</b></div>
          <div className="mb">{parts.map((s, i) => (i % 2 ? <a key={i} href={s} target="_blank" rel="noopener noreferrer">{s}</a> : <Frag key={i}>{s}</Frag>))}</div>
          {hasSig && <div className="msig" dangerouslySetInnerHTML={{ __html: signatureHtml(t.sig) }} />}
        </div>
        <p className="hint" style={{ marginTop: 10 }}>The real email shows the link as an orange “Open presentation” button, with the link written underneath.</p>
      </div>
    </div>
  );
}
const Frag = ({ children }: { children: ReactNode }) => <>{children}</>;
