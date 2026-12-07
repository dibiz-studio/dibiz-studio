import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Service topics that have a dedicated landing page: one URL per topic, so they don't compete in Google.
      { source: "/services/content-production", destination: "/content-production", permanent: true },
      { source: "/services/performance-marketing", destination: "/growth-marketing", permanent: true },
      { source: "/services/website-development", destination: "/web-development", permanent: true },
      // URLs from the old Framer site that Google still has indexed.
      { source: "/case-studies/:slug", destination: "/case-studies", permanent: true },
      { source: "/d2c-book-a-call", destination: "/growth-marketing", permanent: true },
      { source: "/personal-landing-page", destination: "/", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/careers", destination: "/career", permanent: true },
      { source: "/work", destination: "/case-studies", permanent: true },
      { source: "/portfolio", destination: "/case-studies", permanent: true },
      // Old URLs reported as 404 in Search Console (Dec 2026).
      { source: "/review", destination: "/", permanent: true },
      { source: "/reviews", destination: "/", permanent: true },
      { source: "/service-detaits-single", destination: "/services", permanent: true },
      { source: "/service-details-single", destination: "/services", permanent: true },
      { source: "/blog/shopify-vs-custom-website", destination: "/blog/shopify-vs-custom-website-for-d2c-brands", permanent: true },
      { source: "/blog/5-best-ai-tools-for-marketing-2026", destination: "/blog", permanent: true },
      { source: "/blog/search", destination: "/blog", permanent: true },
      { source: "/blog/ai-agents-2026", destination: "/blog", permanent: true },
      { source: "/blog/how-ai-agents-are-changing-business-operations", destination: "/blog", permanent: true },
    ];
  },
};

export default nextConfig;
