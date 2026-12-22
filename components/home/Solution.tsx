import { solutionTags, waLink, waMessages } from "@/lib/site-data";

// The order we build growth in: the foundation first, ads last.
const SOLUTION_STEPS = [
  { title: "Content", text: "High-performing creatives", icon: "M4 6h11v12H4zM15 10l5-3v10l-5-3" },
  { title: "Website", text: "Optimised to convert", icon: "M3 5h18v12H3zM8 21h8M12 17v4" },
  { title: "Retention", text: "Funnels that bring buyers back", icon: "M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4" },
  { title: "Ads", text: "Only when the foundation is ready", icon: "M3 11v2l13 5V6L3 11zM16 9a3 3 0 0 1 0 6", last: true },
];

export default function Solution() {
  return (
    <section className="solution" id="about">
      <div className="container-x">
               <div className="solution-head">
          <span className="proven-btn">About Us</span>
          <h2 className="solution-title">
            <span className="white">The</span> <span className="accent">Solution</span>
          </h2>
        </div>
        <div className="solution-grid">
          <div className="tag-orbit">
            <img
              loading="lazy"
              decoding="async"
              className="bg"
              src="/media/QHwiFG8CdFS1wdIHWtWHvAuzLAM-opt.jpg"
              alt=""
            />
            <div className="tag-cloud">
              {solutionTags.map((tag, i) => (
                <span key={tag} style={{ animationDelay: `${i * 0.3}s` }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="solution-copy">
            <span className="sol-kicker">Our approach</span>
            <h3 className="sol-big">
              Growth isn&apos;t magic. It&apos;s <span>strategy, content &amp; systems</span> working together.
            </h3>
            <p>
              We partner with D2C brands to design end-to-end growth, and spend on ads only when the foundation is
              ready.
            </p>
            <ol className="sol-steps">
              {SOLUTION_STEPS.map((st, i) => (
                <li key={st.title} className={st.last ? "last" : undefined}>
                  <span className="sol-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sol-ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d={st.icon} />
                    </svg>
                  </span>
                  <b>{st.title}</b>
                  <small>{st.text}</small>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="solution-cta">
          <a href={waLink(waMessages.about)} target="_blank" rel="noopener noreferrer" className="btn">
            Schedule a Call
          </a>
        </div>
      </div>
    </section>
  );
}
