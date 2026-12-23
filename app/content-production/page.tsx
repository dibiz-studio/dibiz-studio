import type { Metadata } from "next";
import { JsonLd } from "@/lib/seo";
import { landingJsonLd } from "@/lib/landing-schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { landingHtml } from "./landing-html";
import LandingInit from "./LandingInit";
import "./landing.css";

const TITLE = "Content Production & Ad Film Studio in Mumbai";
const DESCRIPTION =
  "Meta ad creatives, ad films, UGC and creator content for D2C brands, shot and edited in-house in Mumbai. Watch ads we made for XYXX, Fuaark and Signature.";

const OG_IMAGE = { url: "/og/content-production.jpg", width: 1200, height: 630, alt: "Dibiz Studio content production: Meta ad creatives and ad films made in Mumbai" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/content-production" },
  openGraph: { type: "website", url: "/content-production", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

/**
 * Content Production landing page, built from the approved HTML preview so it looks exactly the same.
 * The markup is rendered on the server (good for SEO and speed); LandingInit adds the behaviour
 * (showreel player, brief wizard, WhatsApp links) in the browser.
 * All styles are scoped under .lpc so they never touch the rest of the site.
 * The reels are shared with the Growth Marketing page (/lp/growth/reels/).
 * The header, footer and floating WhatsApp button are the shared site ones, so this page matches the others.
 */
export default function ContentProductionLanding() {
  return (
    <>
      <JsonLd data={landingJsonLd({ html: landingHtml, path: "/content-production", name: "Content Production & Ad Films", serviceType: "Video and ad creative production", description: DESCRIPTION })} />
      <Header />
      <div className="lpc" dangerouslySetInnerHTML={{ __html: landingHtml }} />
      <Footer />
      <LandingInit />
    </>
  );
}
