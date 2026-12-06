import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { DEFAULT_OG_IMAGE, JsonLd, orgRef, SEO } from "@/lib/seo";
import { siteConfig, waLink } from "@/lib/site-data";

const TITLE = "Contact Dibiz Studio | D2C Growth Agency, Malad West, Mumbai";
const DESCRIPTION =
  "Talk to Dibiz Studio on WhatsApp, call +91 89281 86991 or visit our office at Business Bay, Malad West, Mumbai. We reply to every brand enquiry.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${SEO.url}/contact`,
    name: TITLE,
    description: DESCRIPTION,
    about: orgRef(),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SEO.url },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${SEO.url}/contact` },
    ],
  },
];

const wa = waLink("Hi Dibiz Studio, I found you on your website and would like to talk about my brand.");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="grain" />
      <Header />
      <main className="page-simple">
        <section className="ps-hero container-x">
          <span className="proven-btn">Contact</span>
          <h1 className="font-display">Let&apos;s talk about <span className="ps-acc">your brand</span></h1>
          <p className="ps-lead">
            The fastest way to reach us is WhatsApp. Tell us what you sell and where growth feels stuck, and our team
            in Mumbai will get back to you.
          </p>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn">
            Chat on WhatsApp ↗
          </a>
        </section>

        <section className="container-x ps-contact">
          <a className="ps-card ps-c" href={wa} target="_blank" rel="noopener noreferrer">
            <span className="ps-ic">💬</span>
            <h2>WhatsApp</h2>
            <p>{siteConfig.phone}</p>
          </a>
          <a className="ps-card ps-c" href={siteConfig.phoneHref}>
            <span className="ps-ic">☎</span>
            <h2>Call</h2>
            <p>{siteConfig.phone}</p>
          </a>
          <a className="ps-card ps-c" href={`mailto:${siteConfig.email}`}>
            <span className="ps-ic">✉</span>
            <h2>Email</h2>
            <p>{siteConfig.email}</p>
          </a>
          <a className="ps-card ps-c" href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
            <span className="ps-ic">📍</span>
            <h2>Office</h2>
            <p>{siteConfig.address}</p>
          </a>
        </section>

        <section className="container-x ps-grid">
          <div className="ps-card">
            <h2 className="font-display">What to <span className="ps-acc">send us</span></h2>
            <ul className="ps-list plain">
              <li>Your brand name and website or Instagram</li>
              <li>What you need: content, Meta ads, a website, or all three</li>
              <li>Your current monthly ad spend, if you run ads</li>
            </ul>
          </div>
          <div className="ps-card">
            <h2 className="font-display">Looking for something else?</h2>
            <ul className="ps-list">
              <li><Link href="/career">Jobs at Dibiz Studio</Link></li>
              <li><Link href="/case-studies">Brands we work with</Link></li>
              <li><Link href="/blog">Guides for D2C founders</Link></li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
