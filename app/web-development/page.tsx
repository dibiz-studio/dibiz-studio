import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, JsonLd } from "@/lib/seo";
import { landingJsonLd } from "@/lib/landing-schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { landingHtml } from "./landing-html";
import LandingInit from "./LandingInit";
import "./landing.css";

const TITLE = "Website & App Development Company in Mumbai";
const DESCRIPTION =
  "Shopify stores, custom React/Next.js websites and mobile apps for D2C brands, built in Mumbai. See sites we built for Signature, Mindwise and bloomastra.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/web-development" },
  openGraph: { type: "website", url: "/web-development", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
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
      <JsonLd data={landingJsonLd({ html: landingHtml, path: "/web-development", name: "Website & App Development", serviceType: "Website and app development", description: DESCRIPTION })} />
      <Header />
      <div className="lpw" dangerouslySetInnerHTML={{ __html: landingHtml }} />
      <Footer />
      <LandingInit />
    </>
  );
}
