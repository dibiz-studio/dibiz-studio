import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import Footer from "@/components/Footer";
import { landingHtml } from "./landing-html";
import LandingInit from "./LandingInit";
import "./landing.css";

const TITLE = "Content Production & Ad Film Studio in Mumbai";
const DESCRIPTION =
  "Meta ad creatives, ad films, UGC and creator content for D2C brands, written, shot and edited in-house. Watch ads we've made for XYXX, Fuaark, Signature and bloomastra, then plan your shoot on WhatsApp.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/content-production" },
  openGraph: { type: "website", url: "/content-production", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

/**
 * Content Production landing page, built from the approved HTML preview so it looks exactly the same.
 * The markup is rendered on the server (good for SEO and speed); LandingInit adds the behaviour
 * (showreel player, brief wizard, WhatsApp links) in the browser.
 * All styles are scoped under .lpc so they never touch the rest of the site.
 * The reels are shared with the Growth Marketing page (/lp/growth/reels/).
 * The footer is the shared site footer, so this page matches the others.
 */
export default function ContentProductionLanding() {
  return (
    <>
      <div className="lpc" dangerouslySetInnerHTML={{ __html: landingHtml }} />
      <Footer />
      <LandingInit />
    </>
  );
}
