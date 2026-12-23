import type { Metadata } from "next";
import { JsonLd } from "@/lib/seo";
import { landingJsonLd } from "@/lib/landing-schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { landingHtml } from "./landing-html";
import LandingInit from "./LandingInit";
import "./landing.css";

const TITLE = "Shopify, Website & App Development in Mumbai";
const DESCRIPTION =
  "Shopify stores, Next.js websites and mobile apps, built in Mumbai for brands in India and worldwide. See live sites for Signature, Mindwise and bloomastra.";

const OG_IMAGE = { url: "/og/web-development.jpg", width: 1200, height: 630, alt: "Dibiz Studio website and app development: Shopify, Next.js and mobile apps" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/web-development" },
  openGraph: { type: "website", url: "/web-development", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

/**
 * Web & App landing page, built from the approved HTML preview so it looks exactly the same.
 * The markup is rendered on the server (good for SEO and speed); LandingInit adds the behaviour
 * (WhatsApp links, quote wizard, scrolling site recordings) in the browser.
 * All styles are scoped under .lpw so they never touch the rest of the site.
 * The footer is the shared site footer, so this page matches the others.
 */
export default function WebDevelopmentLanding() {
  return (
    <>
      <JsonLd data={landingJsonLd({ html: landingHtml, path: "/web-development", name: "Shopify, Website & App Development", serviceType: "Shopify development, website development and mobile app development", description: DESCRIPTION, areaServed: [{ "@type": "City", name: "Mumbai" }, { "@type": "Country", name: "India" }, { "@type": "Country", name: "United States" }, { "@type": "Country", name: "United Kingdom" }, { "@type": "Country", name: "United Arab Emirates" }, { "@type": "Country", name: "Canada" }] })} />
      <Header />
      <div className="lpw" dangerouslySetInnerHTML={{ __html: landingHtml }} />
      <Footer />
      <LandingInit />
    </>
  );
}
