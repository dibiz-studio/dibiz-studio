import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import StepTimeline from "@/components/StepTimeline";
import { DEFAULT_OG_IMAGE, JsonLd, orgRef, SEO } from "@/lib/seo";
import { howItWorksSteps, siteConfig, solutionTags, testimonials, waLink } from "@/lib/site-data";
import a from "./about.module.css";
import { servicePages, serviceHref } from "@/lib/services";

const TITLE = "About Dibiz Studio: D2C Growth Agency in Mumbai";
const DESCRIPTION =
  "Dibiz Studio brings D2C brands a proven growth system, built across brands that generated ₹110–150 crore in business, and implements it end to end. Mumbai.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

const DIFFERENCES = [
  {
    not: "just content",
    but: "A structured growth system",
    text: "Content is one part of it. Strategy, creatives, ads, website and retention are built to work as one system.",
  },
  {
    not: "experimentation",
    but: "A framework proven across brands",
    text: "You don't pay for us to learn. The same framework has already worked across fashion, wellness, nutraceutical and more.",
  },
  {
    not: "vanity metrics",
    but: "Actual business impact and revenue",
    text: "Likes and reach are not the goal. We measure ourselves on orders, ROAS and revenue.",
  },
  {
    not: "just strategy",
    but: "We implement the entire system",
    text: "No deck-and-leave. Our team in Mumbai writes, shoots, edits, runs the ads and builds the website for you.",
  },
];

const STATS = [
  { value: "₹110–150 Cr", label: "Business generated across the brands our system was built on" },
  { value: "6", label: "In-house skills: strategy, scripts, editing, design, ads and development" },
  { value: "1 team", label: "Owns the creative, the ads and the website, and answers for the result" },
  { value: "Mumbai", label: "Studio in Malad West, working with brands across India and abroad" },
];

// Client logos for the About page: trimmed to the same padding, one per brand.
// Light or white logos sit on a dark tile so they stay visible.
const LOGOS: { slug: string; name: string; dark?: boolean }[] = [
  { slug: "mindwise", name: "Mindwise", dark: true },
  { slug: "zouk", name: "Zouk" },
  { slug: "fuaark", name: "Fuaark" },
  { slug: "la-bella", name: "La Bella" },
  { slug: "teknovace", name: "Teknovace" },
  { slug: "signature", name: "Signature" },
  { slug: "the-quad", name: "The Quad", dark: true },
  { slug: "four-buttons", name: "Four Buttons" },
  { slug: "nostrum", name: "Nostrum" },
  { slug: "munchilicious", name: "Munchilicious" },
  { slug: "aayush", name: "Aayush Wellness" },
  { slug: "bloomastra", name: "Bloom Astra" },
  { slug: "tmkoc", name: "Taarak Mehta Ka Ooltah Chashmah" },
  { slug: "don-julio", name: "Don & Julio" },
  { slug: "aerowalk", name: "Aerowalk" },
  { slug: "xyxx", name: "XYXX", dark: true },
  { slug: "suyu", name: "SUYU", dark: true },
];

const TEAM = ["Strategists", "Scriptwriters", "Video editors", "Designers", "Performance marketers", "Developers"];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SEO.url}/about`,
    name: TITLE,
    description: DESCRIPTION,
    about: orgRef(),
    mainEntity: orgRef(),
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Vaibhav Sharma",
    jobTitle: "Founder",
    url: `${SEO.url}/about`,
    image: `${SEO.url}/about/vaibhav-sharma-founder.webp`,
    worksFor: orgRef(),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SEO.url },
      { "@type": "ListItem", position: 2, name: "About", item: `${SEO.url}/about` },
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="grain" />
      <Header />
      <main className="page-simple">
        <section className={`container-x ${a.hero}`}>
          <div className={a.heroText}>
            <span className="proven-btn">About Us</span>
            <h1 className="font-display">
              We don&apos;t sell deliverables. We bring a <span className="ps-acc">growth system</span> that delivers
              growth.
            </h1>
            <p className={a.lead}>
              We aren&apos;t coming to sell you content or creative ideas. We&apos;re bringing you a growth system that
              has been tested, refined and proven across multiple brands, generating over{" "}
              <strong className="ps-acc">₹110–150 crore in business</strong>. And now, we&apos;re bringing that same
              system to your brand and implementing it for you, from our studio in Mumbai.
            </p>
            <div className={a.ctas}>
              <a
                href={waLink("Hi Dibiz Studio, I read your About page and would like to talk about my brand.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                data-cta="about-hero"
              >
                Schedule a Call ↗
              </a>
              <Link href="/case-studies" className="btn-ghost">
                See Our Work
              </Link>
            </div>
          </div>
          <div className={a.heroVisual}>
            <div className={a.photo}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/about/vaibhav-sharma-founder.webp"
                alt="Vaibhav Sharma, Founder of Dibiz Studio"
                width={363}
                height={638}
                fetchPriority="high"
              />
              <span className={a.photoTag}>
                <b>Vaibhav Sharma</b>
                Founder, Dibiz Studio
              </span>
            </div>
            <div className={`${a.chip} ${a.chip1}`}>
              <b>₹110–150 Cr</b>
              <span>business generated</span>
            </div>
            <div className={`${a.chip} ${a.chip2}`}>
              <b>Content · Ads · Websites</b>
              <span>one in-house team</span>
            </div>
          </div>
        </section>

        <section className={a.brands} aria-label="Brands we have worked with">
          <p className={a.brandsLabel}>Brands we&apos;ve worked with</p>
          <div className={a.rail}>
            <div className={a.track}>
              {[...LOGOS, ...LOGOS].map((l, i) => (
                <span className={`${a.logo}${l.dark ? ` ${a.logoDark}` : ""}`} key={i} aria-hidden={i >= LOGOS.length || undefined}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/about/logos/${l.slug}.webp`} alt={i >= LOGOS.length ? "" : `${l.name} logo`} decoding="async" />
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="container-x">
          <div className={a.stats}>
            {STATS.map((st) => (
              <div key={st.value} className={a.stat}>
                <b>{st.value}</b>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className={`container-x ${a.diff}`} aria-labelledby="diff-title">
          <h2 id="diff-title" className="font-display">
            What makes Dibiz <span className="ps-acc">different</span>
          </h2>
          <div className={a.diffGrid}>
            {DIFFERENCES.map((d, i) => (
              <div key={d.not} className={a.diffCard}>
                <span className={a.num}>{String(i + 1).padStart(2, "0")}</span>
                <p className={a.not}>Not {d.not}</p>
                <h3>{d.but}</h3>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container-x">
          <blockquote className={a.quote}>
            <svg className={a.qMark} viewBox="0 0 48 36" aria-hidden="true">
              <path d="M0 36V21.6C0 9.6 6.4 2.4 19.2 0l2 4.8C13.6 7 10.4 11 10 16.8h9.2V36H0zm28.8 0V21.6c0-12 6.4-19.2 19.2-21.6l2 4.8c-7.6 2.2-10.8 6.2-11.2 12H48V36H28.8z" fill="currentColor" />
            </svg>
            <p>
              We don&apos;t reinvent the wheel for every brand. We bring a{" "}
              <span className="ps-acc">proven growth engine</span>, built across brands, and customise and implement
              it to accelerate your business.
            </p>
            <footer>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/about/vaibhav-sharma-face.webp" alt="" width={44} height={44} loading="lazy" />
              <span>
                <b>Vaibhav Sharma</b>
                Founder, Dibiz Studio
              </span>
            </footer>
          </blockquote>
        </section>

        <section className="container-x ps-grid">
          <div className="ps-card">
            <h2 className="font-display">What we <span className="ps-acc">believe</span></h2>
            <p>
              Growth isn&apos;t magic. It&apos;s strategy, content and systems working together. We fix the foundation
              first (the offer, the creatives and the website) and only then put money behind ads, so every rupee
              spent has a fair chance of coming back.
            </p>
            <ul className="ps-tags">
              {solutionTags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="ps-card">
            <h2 className="font-display">What we <span className="ps-acc">do</span></h2>
            <ul className={a.svcList}>
              {servicePages.map((p) => (
                <li key={p.slug}>
                  <Link href={serviceHref(p)}>
                    {p.navLabel} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              Brands we work with include {testimonials.map((t) => t.role.replace(/^(Founder|Team),\s*/, "")).join(", ")}.
              Read what they say on our <Link href="/case-studies">client work</Link> page.
            </p>
          </div>
        </section>

        <section className="container-x">
          <div className={`ps-card ${a.founder}`}>
            <div>
              <span className="proven-btn">Meet the founder</span>
              <div className={a.fHead}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/about/vaibhav-sharma-face.webp" alt="Vaibhav Sharma" width={72} height={72} loading="lazy" />
                <div>
                  <h2 className="font-display">
                    Vaibhav <span className="ps-acc">Sharma</span>
                  </h2>
                  <p className={a.fRole}>Founder, Dibiz Studio</p>
                </div>
              </div>
              <p>
                Vaibhav built Dibiz Studio around one belief: brands don&apos;t need more deliverables, they need a
                system that delivers growth. That system has been tested and refined across multiple brands, and
                one team owns the creative, the ads and the website, and answers for the result.
              </p>
              <p>
                He leads strategy for every brand we work with, from the first brief to scaling what works, and
                personally keeps the team close to each client&apos;s numbers. Under him, Dibiz has grown into a
                Mumbai studio that writes, shoots, edits, runs ads and builds websites in-house.
              </p>
              <a
                href="https://in.linkedin.com/company/dibiz-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Dibiz Studio on LinkedIn ↗
              </a>
            </div>
            <div className={a.fSide}>
              <ul className={a.fLeads}>
                <li>
                  <b>Strategy for every brand</b>
                  <span>From the first brief to scaling what works</span>
                </li>
                <li>
                  <b>One team, one result</b>
                  <span>Creative, ads and website under one roof</span>
                </li>
                <li>
                  <b>Close to the numbers</b>
                  <span>Orders, ROAS and revenue, not likes</span>
                </li>
              </ul>
              <blockquote className={a.fQuote}>
                &ldquo;We don&apos;t hire for resumes. We hire for hunger. If you want ownership, fast learning and
                work that actually ships, you&apos;ll fit right in here.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <section className="container-x ps-founder">
          <div className="ps-card">
            <span className="proven-btn">Our team</span>
            <h2 className="font-display">
              Built <span className="ps-acc">in-house</span>
            </h2>
            <p>
              Strategists, scriptwriters, video editors, designers, performance marketers and developers work
              together under one roof, so nothing gets lost between teams. Want to join us? See{" "}
              <Link href="/career">open roles</Link>.
            </p>
            <ul className={a.team}>
              {TEAM.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="ps-card">
            <span className="proven-btn">Visit us</span>
            <h2 className="font-display">Malad West, <span className="ps-acc">Mumbai</span></h2>
            <p>{siteConfig.address}</p>
            <p>
              <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a> ·{" "}
              <Link href="/contact">All contact details</Link>
            </p>
          </div>
        </section>

        <section className="container-x ps-steps">
          <h2 className="font-display">How we <span className="ps-acc">work</span></h2>
          <StepTimeline steps={howItWorksSteps} />
        </section>
      </main>
      <CtaSection heading="Want one team for your content, ads and website?" />
      <Footer />
    </>
  );
}
