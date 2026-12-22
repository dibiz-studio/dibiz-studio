import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllPosts, SITE } from "@/lib/blog";
import { PostCard } from "@/components/blog/PostCard";
import { servicePages, serviceHref } from "@/lib/services";
import { DEFAULT_OG_IMAGE, JsonLd, orgRef } from "@/lib/seo";
import CtaBox from "@/components/blog/CtaBox";
import b from "../blog/blog.module.css";
import s from "./services.module.css";

const TITLE = "D2C Marketing Services in India";

const STEPS = [
  { title: "Audit", desc: "We look at your ads, creatives, website and repeat purchases together, and find where money is leaking before adding spend." },
  { title: "Test", desc: "We find your hero product, hero message and hero ad with small, fast tests across different angles and formats." },
  { title: "Scale", desc: "We put budget behind what is proven, keep new creatives coming every week, and keep fixing the pages that convert." },
];

const PICK = [
  { need: "Your ads look the same as everyone else's, or creatives fatigue fast", href: "/content-production", label: "Content production" },
  { need: "You spend on Meta or Google ads but ROAS is low or falling", href: "/growth-marketing", label: "Growth marketing" },
  { need: "People click your ads but don't buy, or your site is slow on mobile", href: "/web-development", label: "Website development" },
  { need: "Customers buy once and never come back, or nobody talks about your brand", href: "/services/brand-community", label: "Brand & community" },
];

const FAQS = [
  {
    q: "Which services does Dibiz Studio offer?",
    a: "Four services for D2C brands: content production (ad creatives, UGC and reels), growth marketing (Meta and Google ads), website development (Shopify and custom Next.js websites) and brand & community building. Brands can take one service or run all four together.",
  },
  {
    q: "Do I need all four services?",
    a: "No. Many brands start with the one that is holding growth back most, often creatives or the website, and add others later. We will tell you honestly which one to start with after a short first call.",
  },
  {
    q: "Why run content, ads and the website with one team?",
    a: "Because they depend on each other. The ad has to stop the scroll, the landing page has to match the ad, and the product page has to close the sale. When one team owns all three, results are easier to read and faster to fix.",
  },
  {
    q: "Do you work with brands outside Mumbai?",
    a: "Yes. Our studio is in Malad West, Mumbai, and we work with D2C brands across India over calls and WhatsApp. Products can be shipped to us for shoots.",
  },
  {
    q: "How do we get started?",
    a: "Message us on WhatsApp. We start with a short call about your brand, look at your ads, creatives and website, and tell you what we would fix first.",
  },
];
const DESCRIPTION =
  "Growth services for D2C brands in India: content production, Meta ads, Shopify and custom websites, and brand & community building, by Dibiz Studio, Mumbai.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: { type: "website", url: "/services", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

export default function ServicesIndex() {
  const posts = getAllPosts().slice(0, 3);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Dibiz Studio services",
    itemListElement: servicePages.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: p.category,
        url: `${SITE.url}${serviceHref(p)}`,
        description: p.metaDescription,
        provider: orgRef(),
      },
    })),
  };

  return (
    <div className={b.page}>
      <JsonLd data={[jsonLd, faqLd]} />

      <div className={b.hero}>
        <p className={b.eyebrow}>Our Services</p>
        <h1 className={b.heroTitle}>
          Growth services for <em>D2C brands</em>
        </h1>
        <p className={b.heroText}>
          Content, ads, websites and community, run as one system from our studio in Mumbai. We fix the foundation
          first, then scale what works.
        </p>
      </div>

      <div className={s.cards}>
        {servicePages.map((p) => (
          <Link key={p.slug} href={serviceHref(p)} className={s.box} style={{ textDecoration: "none" }}>
            <Image
              src={p.img}
              alt={`${p.category} services`}
              width={800}
              height={600}
              sizes="(max-width: 640px) 100vw, 50vw"
              style={{ width: "100%", height: "auto", borderRadius: 12, marginBottom: 18 }}
            />
            <h2 style={{ margin: "0 0 8px", fontFamily: "var(--display)", fontSize: 22, fontWeight: 600 }}>
              {p.category}
            </h2>
            <p>{p.metaDescription}</p>
          </Link>
        ))}
      </div>

      <section className={b.section} aria-labelledby="how">
        <h2 id="how" className={b.sectionTitle}>
          How we work with D2C brands
        </h2>
        <div className={s.steps}>
          {STEPS.map((x) => (
            <div key={x.title} className={s.box}>
              <h3>{x.title}</h3>
              <p>{x.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={b.section} aria-labelledby="pick">
        <h2 id="pick" className={b.sectionTitle}>
          Which service do you need?
        </h2>
        <div className={s.cards}>
          {PICK.map((x) => (
            <Link key={x.href} href={x.href} className={s.box} style={{ textDecoration: "none" }}>
              <p style={{ margin: "0 0 10px" }}>{x.need}</p>
              <h3 style={{ margin: 0, color: "var(--accent)" }}>{x.label} →</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${b.section} ${s.faqWrap}`} aria-labelledby="faq">
        <div className={b.faq}>
          <h2 id="faq" className={b.sectionTitle}>
            Frequently asked questions
          </h2>
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section className={b.section} aria-labelledby="guides">
          <h2 id="guides" className={b.sectionTitle}>
            Latest guides for D2C brands
          </h2>
          <div className={b.grid}>
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <div className={b.section}>
        <CtaBox context="services page" />
      </div>
    </div>
  );
}
