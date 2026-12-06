import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import StepTimeline from "@/components/StepTimeline";
import { DEFAULT_OG_IMAGE, JsonLd, orgRef, SEO } from "@/lib/seo";
import { howItWorksSteps, siteConfig, solutionTags, testimonials } from "@/lib/site-data";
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
        <section className="ps-hero container-x">
          <span className="proven-btn">About Us</span>
          <h1 className="font-display">
            We don&apos;t sell deliverables. We bring a <span className="ps-acc">growth system</span> that delivers
            growth.
          </h1>
          <p className="ps-lead">
            We aren&apos;t coming to sell you content or creative ideas. We&apos;re bringing you a growth system that has
            been tested, refined and proven across multiple brands, generating over{" "}
            <strong className="ps-acc">₹110–150 crore in business</strong>. And now, we&apos;re bringing that same
            system to your brand and implementing it for you, from our studio in Mumbai.
          </p>
        </section>

        <section className="container-x ps-diff" aria-labelledby="diff-title">
          <h2 id="diff-title" className="font-display">
            What makes Dibiz <span className="ps-acc">different</span>
          </h2>
          <div className="ps-diff-grid">
            {DIFFERENCES.map((d) => (
              <div key={d.not} className="ps-diff-card">
                <p className="ps-not">Not {d.not}</p>
                <h3>{d.but}</h3>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container-x">
          <blockquote className="ps-big-q">
            <p>
              &ldquo;We don&apos;t reinvent the wheel for every brand. We bring a{" "}
              <span className="ps-acc">proven growth engine</span>, built across brands, and customise and implement
              it to accelerate your business.&rdquo;
            </p>
            <footer>Vaibhav Sharma, Founder</footer>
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
            <ul className="ps-list">
              {servicePages.map((p) => (
                <li key={p.slug}>
                  <Link href={serviceHref(p)}>{p.navLabel}</Link>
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
          <div className="ps-card ps-fd">
            <div className="ps-fd-photo">
              <img
                src="/about/vaibhav-sharma-founder.webp"
                alt="Vaibhav Sharma, Founder of Dibiz Studio"
                width={363}
                height={638}
                loading="lazy"
              />
            </div>
            <div>
              <span className="proven-btn">Meet the founder</span>
              <h2 className="font-display">
                Vaibhav <span className="ps-acc">Sharma</span>
              </h2>
              <p className="ps-fd-role">Founder, Dibiz Studio</p>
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
              <blockquote className="ps-fd-q">
                &ldquo;We don&apos;t hire for resumes. We hire for hunger. If you want ownership, fast learning and
                work that actually ships, you&apos;ll fit right in here.&rdquo;
              </blockquote>
              <a
                href="https://in.linkedin.com/company/dibiz-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Dibiz Studio on LinkedIn ↗
              </a>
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
