import type { Metadata } from "next";
import { JsonLd } from "@/lib/seo";
import { landingJsonLd } from "@/lib/landing-schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { landingHtml } from "./landing-html";
import LandingInit from "./LandingInit";
import "./landing.css";

const TITLE = "Growth Marketing Agency in Mumbai for D2C Brands";
const DESCRIPTION =
  "Meta ads, creative strategy and conversion work that scale D2C brands profitably. Real results: 9.11x ROAS for Smartveda and ₹2.4 Cr revenue for LST.";

const OG_IMAGE = { url: "/og/growth-marketing.jpg", width: 1200, height: 630, alt: "Dibiz Studio growth marketing for D2C brands: Meta ads and creative strategy" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/growth-marketing" },
  openGraph: { type: "website", url: "/growth-marketing", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

/**
 * Growth Marketing landing page, built from the approved HTML preview so it looks exactly the same.
 * The markup is rendered on the server (good for SEO and speed); LandingInit adds the behaviour
 * (reel player, case study tabs, industries slider, lead form, WhatsApp links) in the browser.
 * All styles are scoped under .lpg so they never touch the rest of the site.
 * The header, footer and floating WhatsApp button are the shared site ones, so this page matches the others.
 */
export default function GrowthMarketingLanding() {
  return (
    <>
      <JsonLd data={landingJsonLd({ html: landingHtml, path: "/growth-marketing", name: "Growth Marketing for D2C Brands", serviceType: "Performance marketing", description: DESCRIPTION })} />
      <Header />
      <div className="lpg" dangerouslySetInnerHTML={{ __html: landingHtml }} />
      <Footer />
      <LandingInit />
    </>
  );
}
