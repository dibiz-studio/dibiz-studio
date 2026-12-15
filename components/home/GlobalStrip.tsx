import Link from "next/link";

/** Home page strip that sends visitors from outside India to the international landing page (/global). */
export default function GlobalStrip() {
  return (
    <section className="gstrip-wrap" aria-label="International clients">
      <div className="container-x">
        <Link href="/global" className="gstrip" data-cta="home-global-strip">
          <span className="gstrip-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
            </svg>
          </span>
          <span className="gstrip-txt">
            <b>Outside India?</b>
            <span>We build Shopify stores, websites and apps for businesses in the US, UK, Dubai, Canada and worldwide.</span>
          </span>
          <span className="gstrip-go">
            View international services <i aria-hidden="true">→</i>
          </span>
        </Link>
      </div>
    </section>
  );
}
