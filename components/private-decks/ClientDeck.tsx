"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Deck = { id: string; name: string; embed: string };
type Granted = { person: { name: string; code: string; wm: boolean; protect: boolean; secondsLeft: number }; decks: Deck[]; direct: boolean };

function Logo({ small }: { small?: boolean }) {
  return small
    ? <span className="logo" style={{ fontSize: 15 }}><i style={{ width: 26, height: 26, fontSize: 11, borderRadius: 8 }}>db</i></span>
    : <div className="logo"><i>db</i>Dibiz</div>;
}

/** Client side of the private decks: code entry, deck list and the full-screen Canva viewer. */
export default function ClientDeck({ token }: { token?: string }) {
  const [phase, setPhase] = useState<"loading" | "gate" | "list" | "view">(token ? "loading" : "gate");
  const [msg, setMsg] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [granted, setGranted] = useState<Granted | null>(null);
  const [deck, setDeck] = useState<Deck | null>(null);

  const verify = useCallback(async (body: { token?: string; code?: string }) => {
    setBusy(true);
    try {
      const r = await fetch("/api/decks/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!j.ok) { setMsg(j.msg || "Something went wrong."); setPhase("gate"); return; }
      const g = j as Granted;
      setGranted(g); setMsg("");
      if (!g.decks.length) { setMsg("No presentations are attached to this access yet."); setPhase("gate"); return; }
      if (g.direct || g.decks.length === 1) { setDeck(g.decks[0]); setPhase("view"); } else setPhase("list");
    } catch {
      setMsg("Couldn't connect. Please check your internet and try again."); setPhase("gate");
    } finally { setBusy(false); }
  }, []);

  const started = useRef(false);   // one check per page load (React dev mode runs effects twice)
  useEffect(() => { if (token && !started.current) { started.current = true; verify({ token }); } }, [token, verify]);

  if (phase === "loading") return <section className="gate"><div className="box"><Logo /><p style={{ marginTop: 24 }}>Opening your presentation…</p></div></section>;

  if (phase === "view" && granted && deck)
    return <Viewer granted={granted} deck={deck}
      onBack={granted.decks.length > 1 ? () => { setPhase("list"); setDeck(null); } : undefined}
      onClose={(m) => { setPhase("gate"); setDeck(null); setMsg(m || ""); }} />;

  if (phase === "list" && granted)
    return (
      <section className="gate"><div className="box">
        <Logo />
        <h1>Hi {granted.person.name.split(/[\s·,]+/)[0]}</h1>
        <p>Here are the presentations shared with you.</p>
        <div className="list">
          {granted.decks.map((d) => (
            <button key={d.id} className="deckbtn" onClick={() => { setDeck(d); setPhase("view"); }}>
              <span className="ic">▶</span><span><b>{d.name}</b><small>Presentation</small></span>
            </button>
          ))}
        </div>
      </div></section>
    );

  return (
    <section className="gate"><div className="box">
      <Logo />
      <h1>Private presentation</h1>
      <p>Enter the access code Dibiz shared with you.</p>
      <form onSubmit={(e) => { e.preventDefault(); if (code.replace("-", "").length === 8) verify({ code }); else setMsg("The code has 8 letters and numbers, like K7QM-X2PD."); }} autoComplete="off">
        <label className="l" htmlFor="pd-code" style={{ textAlign: "left" }}>Access code</label>
        <input className="inp code" id="pd-code" placeholder="XXXX-XXXX" maxLength={9} autoCapitalize="characters" spellCheck={false} value={code}
          onChange={(e) => { const v = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8); setCode(v.length > 4 ? `${v.slice(0, 4)}-${v.slice(4)}` : v); }} />
        <p className="err" role="alert">{msg}</p>
        <button className="btn or" style={{ width: "100%", minHeight: 48, marginTop: 6 }} disabled={busy}>{busy ? "Checking…" : "Open presentation"}</button>
      </form>
      <div className="foot">Prepared privately for you by Dibiz Studio · Mumbai</div>
    </div></section>
  );
}

function Viewer({ granted, deck, onBack, onClose }: { granted: Granted; deck: Deck; onBack?: () => void; onClose: (msg?: string) => void }) {
  const p = granted.person;
  const [paused, setPaused] = useState(false);
  const [left, setLeft] = useState(p.secondsLeft);
  const ended = useRef(false);

  // session timer
  useEffect(() => {
    if (!p.secondsLeft) return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [p.secondsLeft]);
  useEffect(() => {
    if (p.secondsLeft && left <= 0 && !ended.current) {
      ended.current = true;
      fetch("/api/decks/end", { method: "POST" }).finally(() => onClose("Your viewing session ended. Open your link or enter the code again to continue."));
    }
  }, [left, p.secondsLeft, onClose]);

  // light protection (a deterrent, not a lock)
  useEffect(() => {
    if (!p.protect) return;
    const pause = () => setTimeout(() => {
      if (document.activeElement?.tagName === "IFRAME" && !document.hidden) return;   // clicking into the Canva player
      setPaused(true);
    }, 0);
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ["p", "s", "c", "u"].includes(k)) e.preventDefault();
      if (k === "printscreen") setPaused(true);
    };
    const onVis = () => { if (document.hidden) setPaused(true); };
    const onCtx = (e: MouseEvent) => e.preventDefault();
    window.addEventListener("blur", pause);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVis);
    document.addEventListener("contextmenu", onCtx);
    return () => { window.removeEventListener("blur", pause); document.removeEventListener("keydown", onKey); document.removeEventListener("visibilitychange", onVis); document.removeEventListener("contextmenu", onCtx); };
  }, [p.protect]);

  const wm = (() => {
    const txt = `${p.name} · ${p.code} · ${new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`.replace(/[<>&"']/g, "");
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='420' height='220'><text x='0' y='120' fill='#808080' font-family='Inter,Arial' font-size='16' font-weight='600' transform='rotate(-24 210 110)'>${txt}</text></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  })();
  const mm = Math.max(0, Math.floor(left / 60)), ss = Math.max(0, left % 60);

  return (
    <div className="viewer">
      <div className="vbar">
        {onBack && <button className="btn sm ghost" onClick={onBack}>← All</button>}
        <Logo small />
        <span className="t">{deck.name}</span>
        <span className="tm">{p.secondsLeft ? `${mm}:${String(ss).padStart(2, "0")}` : ""}</span>
        <button className="btn sm" onClick={() => onClose()}>Close</button>
      </div>
      <div className="stage">
        {deck.embed
          ? <iframe src={deck.embed} title={deck.name} allowFullScreen allow="autoplay; fullscreen; encrypted-media; picture-in-picture" />
          : <div className="empty"><b style={{ color: "var(--ink)" }}>This presentation will be ready shortly.</b><br />Please contact Dibiz if it doesn&apos;t open.</div>}
        {p.wm && <div className="wm" style={{ backgroundImage: wm }} />}
        {paused && <button className="shade" onClick={() => setPaused(false)}><div><b>Paused</b><p className="hint">Tap here to keep viewing.</p></div></button>}
      </div>
    </div>
  );
}
