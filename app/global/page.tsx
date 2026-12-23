import type { Metadata } from "next";
import { JsonLd } from "@/lib/seo";
import { landingJsonLd } from "@/lib/landing-schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { globalHtml } from "./global-html";
import GlobalInit from "./GlobalInit";
import "./global.css";

const TITLE = "Website & Shopify Developers for US, UK & Dubai";
const DESCRIPTION =
  "Hire an expert Shopify, website and app development team in India for your US, UK, Dubai or Canada business. Fixed quotes, weekly updates, PayPal or card.";

const OG_IMAGE = { url: "/og/global.jpg", width: 1200, height: 630, alt: "Dibiz Studio builds websites and apps for brands in the US, UK, Dubai and Canada" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/global" },
  openGraph: { type: "website", url: "/global", title: TITLE, description: DESCRIPTION, locale: "en_US", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

/**
 * International landing page for clients outside India (US, UK, Dubai, Canada and worldwide).
 * Built from the approved HTML preview, so it looks exactly the same. The markup is rendered on the
 * server (good for SEO and speed); GlobalInit adds the behaviour (live clocks, enquiry form, scrolling
 * site previews) in the browser. All styles are scoped under .gl so they never touch the rest of the site.
 */
export default function GlobalLanding() {
  return (
    <>
      <JsonLd
        data={landingJsonLd({
          html: globalHtml,
          path: "/global",
          name: "Shopify, Website & App Development for Global Brands",
          serviceType: "Shopify development, website development and mobile app development",
          description: DESCRIPTION,
          areaServed: [
            { "@type": "Country", name: "United States" },
            { "@type": "Country", name: "United Kingdom" },
            { "@type": "Country", name: "United Arab Emirates" },
            { "@type": "Country", name: "Canada" },
            { "@type": "Place", name: "Worldwide" },
          ],
        })}
      />
      <Header />
      <div className="gl" lang="en" dangerouslySetInnerHTML={{ __html: globalHtml }} />
      <Footer />
      <GlobalInit />
    </>
  );
}
