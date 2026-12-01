"use client";

import { useEffect, useRef } from "react";
import { testimonials } from "@/lib/site-data";

const LINE1 = "Most brands create content that looks good";
const LINE2 = "then struggle with low website conversions, inconsistent content, and zero repeat customers.";

const WORDS = [
  ...LINE1.split(" ").map((word) => ({ word, accent: true })),
  ...LINE2.split(" ").map((word) => ({ word, accent: false })),
];

export default function RevealSection() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const textEl = textRef.current;
    if (!textEl) return;

    function updateWords() {
      if (!textEl) return;
      const rect = textEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.45;
      const total = rect.height + (start - end);
      const traveled = start - rect.top;
      let progress = traveled / total;
      progress = Math.max(0, Math.min(1, progress));

      const activeCount = Math.round(progress * WORDS.length);
      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        el.classList.toggle("active", i < activeCount);
      });
    }

    window.addEventListener("scroll", updateWords, { passive: true });
    window.addEventListener("resize", updateWords);
    updateWords();

    return () => {
      window.removeEventListener("scroll", updateWords);
      window.removeEventListener("resize", updateWords);
    };
  }, []);

  return (
    <section className="reveal-section">
      <div className="container-x">
        <p className="reveal-text font-display" ref={textRef}>
          {WORDS.map((w, i) => (
            <span
              key={i}
              className={`rv-word${w.accent ? " rv-accent" : ""}`}
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
            >
              {w.word}{" "}
            </span>
          ))}
        </p>
        <div className="reveal-card">
          <h3>
            #1 CREATIVE LED
            <br />
            GROWTH PARTNERS
            <br />
            INDIA TRUST
          </h3>
          <div className="avatar-row" style={{ flexWrap: "nowrap", gap: "clamp(0.7rem, 3vw, 1.1rem)" }}>
            <div className="avatar-stack" style={{ flexShrink: 0 }}>
              {testimonials.map((t, i) => (
                <img
                  key={t.img}
                  loading="lazy"
                  decoding="async"
                  src={t.img}
                  alt={`${t.role} logo`}
                  title={t.role}
                  style={{
                    width: "clamp(1.9rem, 7.6vw, 2.9rem)",
                    height: "clamp(1.9rem, 7.6vw, 2.9rem)",
                    marginLeft: i ? "clamp(-0.6rem, -1.8vw, -0.4rem)" : 0,
                    padding: "clamp(3px, 1vw, 5px)",
                    objectFit: "contain",
                    background: "#fff",
                    border: "2px solid #0d0d0d",
                    boxShadow: "0 0 0 1px rgba(255,255,255,0.12), 0 4px 12px rgba(0,0,0,0.45)",
                    position: "relative",
                    zIndex: testimonials.length - i,
                  }}
                />
              ))}
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="stars" style={{ letterSpacing: "0.08em", lineHeight: 1.2 }}>★★★★★</div>
              <div className="review-sub" style={{ fontSize: "clamp(0.72rem, 3vw, 0.85rem)", marginTop: 2 }}>
                <b style={{ color: "#fff", fontWeight: 600 }}>200+</b> <span style={{ whiteSpace: "nowrap" }}>5 Star Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
