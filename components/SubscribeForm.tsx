"use client";

import { useState, type FormEvent } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<{ kind: "idle" | "busy" | "ok" | "err"; msg?: string }>({ kind: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.kind === "busy") return;
    const company = (new FormData(e.currentTarget).get("company") as string) || "";
    setState({ kind: "busy" });
    try {
      const r = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, page: window.location.pathname }),
      });
      const j = (await r.json()) as { ok: boolean; msg?: string };
      if (j.ok) { setEmail(""); setState({ kind: "ok", msg: j.msg }); }
      else setState({ kind: "err", msg: j.msg || "Please try again." });
    } catch {
      setState({ kind: "err", msg: "Couldn't connect. Please try again." });
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="newsletter" style={{ marginBottom: 0 }}>
        <label htmlFor="footer-email" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          Email address
        </label>
        <input id="footer-email" type="email" name="email" autoComplete="email" placeholder="name@email.com" required
          value={email} onChange={(e) => { setEmail(e.target.value); if (state.kind !== "busy") setState({ kind: "idle" }); }} />
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1 }} />
        <button type="submit" className="btn" style={{ whiteSpace: "nowrap" }} disabled={state.kind === "busy"}>
          {state.kind === "busy" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p role="status" aria-live="polite" style={{ margin: ".5rem 0 1.5rem", fontSize: ".85rem", color: state.kind === "err" ? "#ff8a7a" : "var(--accent)" }}>
        {state.msg}
      </p>
      <p style={{ margin: "-1rem 0 1.5rem", fontSize: ".75rem", color: "var(--muted)" }}>
        Occasional growth tips. Unsubscribe anytime. <a href="/privacy-policy" style={{ textDecoration: "underline" }}>Privacy Policy</a>
      </p>
    </form>
  );
}
