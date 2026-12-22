import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/blog";
import { caseStudies } from "@/lib/case-studies";
import { servicePages, serviceHref as serviceLink } from "@/lib/services";
import { clientLogos, clientLogoSrc, waLink } from "@/lib/site-data";
import { DEFAULT_OG_IMAGE, JsonLd, orgRef } from "@/lib/seo";
import CtaBox from "@/components/blog/CtaBox";
import b from "../blog/blog.module.css";
import s from "./case-studies.module.css";

const TITLE = "Case Studies: D2C Brands We've Helped Grow";
const DESCRIPTION =
  "How Dibiz Studio works with D2C brands like Mindwise, XYXX, Signature, Fuaark, Zouk and bloomastra on websites, ad creatives, Meta ads and brand building.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/case-studies" },
  openGraph: { type: "website", url: "/case-studies", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

// Clean, trimmed logos shared with the home and about pages (public/about/logos).
const logoFor = (slug: string) => clientLogos.find((l) => l.slug === slug);
const studySlugs = new Set(caseStudies.map((c) => c.slug));
// Brands without their own case study go in the logo wall below.
const moreLogos = clientLogos.filter((l) => !studySlugs.has(l.slug));
// Both rows carry every logo (second row starts halfway) so neither row runs short.
const half = Math.ceil(moreLogos.length / 2);
const logoRows = [moreLogos, [...moreLogos.slice(half), ...moreLogos.slice(0, half)]];

function Tile({ slug, fallback, alt, className }: { slug: string; fallback: string; alt: string; className: string }) {
  const l = logoFor(slug);
  return (
    <span className={`${className} ${l?.dark ? s.dark : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={l ? clientLogoSrc(l) : fallback} alt={alt} decoding="async" />
    </span>
  );
}

const serviceHref = (name: string) => {
  const p = servicePages.find((sp) => sp.category === name);
  return p ? serviceLink(p) : "/services";
};

export default function CaseStudiesPage() {
  const url = `${SITE.url}/case-studies`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: TITLE,
      description: DESCRIPTION,
      url,
      publisher: orgRef(),
      hasPart: caseStudies.map((c) => ({
        "@type": "CreativeWork",
        name: `${c.brand} case study`,
        url: `${url}#${c.slug}`,
        about: c.services,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: url },
      ],
    },
  ];

  return (
    <div className={b.page}>
      <JsonLd data={jsonLd} />

      <div className={b.hero}>
        <p className={b.eyebrow}>Selected Work</p>
        <h1 className={b.heroTitle}>
          Brands we&apos;ve helped <em>grow</em>
        </h1>
        <p className={b.heroText}>
          A few of the D2C brands we&apos;ve built websites, ad creatives, Meta ads and brands for, and what they say about
          working with us.
        </p>
        <div className={s.heroCtas}>
          <a
            href={waLink("Hi Dibiz Studio, I saw your work and would like to discuss my brand.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            data-cta="work-hero"
          >
            Talk to Us on WhatsApp ↗
          </a>
          <Link href="/services" className="btn-ghost">
            Our Services
          </Link>
        </div>
      </div>

      <nav aria-label="Jump to a case study" className={s.jump}>
        {caseStudies.map((c) => (
          <a key={c.slug} href={`#${c.slug}`}>
            <Tile slug={c.slug} fallback={c.logo} alt="" className={s.jumpTile} />
            <span>{logoFor(c.slug)?.name ?? c.brand}</span>
          </a>
        ))}
      </nav>

      <div className={s.list}>
        {caseStudies.map((c) => (
          <article key={c.slug} id={c.slug} className={s.study} aria-labelledby={`${c.slug}-title`}>
            <div className={s.side}>
              <Tile slug={c.slug} fallback={c.logo} alt={`${c.brand} logo`} className={s.logo} />
              <h2 id={`${c.slug}-title`} className={s.brand}>
                {logoFor(c.slug)?.name ?? c.brand}
              </h2>
              {c.duration && <p className={s.duration}>{c.duration} together</p>}
              <ul className={s.tags} aria-label="Services">
                {c.services.map((name) => (
                  <li key={name}>
                    <Link href={serviceHref(name)}>{name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.body}>
              <div>
                <p className={s.label}>The brief</p>
                <p className={s.brief}>{c.brief}</p>
              </div>

              <div>
                <p className={s.label}>What we did</p>
                <ul className={s.work}>
                  {c.work.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>

              {c.results.length > 0 && (
                <div>
                  <p className={s.label}>Results</p>
                  <div className={s.results}>
                    {c.results.map((r) => (
                      <div key={r.label} className={s.metric}>
                        <b>{r.value}</b>
                        <span>{r.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <blockquote className={s.quote}>
                <svg className={s.qmark} viewBox="0 0 32 24" aria-hidden="true">
                  <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0Zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19Z" />
                </svg>
                <p>&ldquo;{c.quote}&rdquo;</p>
                <footer>— {c.quoteBy}</footer>
              </blockquote>

              <a
                className={s.studyCta}
                href={waLink(`Hi Dibiz Studio, I saw your ${c.brand} case study and would like similar results for my brand.`)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta={`case-study-${c.slug}`}
              >
                Want this for your brand? Chat on WhatsApp <i aria-hidden="true">→</i>
              </a>
            </div>
          </article>
        ))}
      </div>

      <section className={`${b.section} ${s.wall}`} aria-labelledby="more-brands">
        <p className={s.wallEyebrow}>And many more</p>
        <h2 id="more-brands" className={s.moreTitle}>
          Brands that <em>trust us</em>
        </h2>
        <p className={s.moreText}>Content, ads and websites for D2C and fashion brands.</p>
        <div className={s.marquee}>
          {[logoRows[0], logoRows[1]].map((row, r) => (
            <div key={r} className={`${s.track} ${r === 1 ? s.reverse : ""}`}>
              {/* Each row is rendered twice for a seamless loop; the copy is hidden from screen readers. */}
              {[0, 1].map((copy) => (
                <ul key={copy} className={s.row} aria-hidden={copy === 1 || undefined}>
                  {row.map((l) => (
                    <li key={l.slug} className={l.dark ? s.dark : undefined}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={clientLogoSrc(l)} alt={copy === 1 ? "" : `${l.name} logo`} decoding="async" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className={b.section}>
        <CtaBox context="case studies" title="Your brand could be next" />
      </div>
    </div>
  );
}
