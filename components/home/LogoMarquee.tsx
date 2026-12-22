import FadeUp from "@/components/FadeUp";
import { clientLogos, clientLogoSrc } from "@/lib/site-data";

export default function LogoMarquee() {
  const half = Math.ceil(clientLogos.length / 2);
  const rows = [clientLogos.slice(0, half), clientLogos.slice(half)];

  return (
    <section className="logos-section">
      <div className="container-x">
        <FadeUp>
          <span className="pill-label">BRAND COLLABORATIONS</span>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", margin: 0 }}>
            <span style={{ color: "var(--accent)" }}>Brands</span> that trust us
          </h2>
        </FadeUp>
      </div>
      <div className="logos-marquee">
        {rows.map((row, r) => (
          <div key={r} className={`logos-row ${r === 0 ? "r1" : "r2"}`}>
            {/* The second copy only exists for the seamless loop, so screen readers and crawlers skip it */}
            {[...row, ...row].map((l, i) => {
              const dup = i >= row.length;
              return (
                <span key={i} className={`logo-tile${l.dark ? " dark" : ""}`} aria-hidden={dup || undefined}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src={clientLogoSrc(l)} alt={dup ? "" : `${l.name} logo, a Dibiz Studio client`} />
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
