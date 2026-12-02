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
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/about-us", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/", permanent: true },
      { source: "/contact-us", destination: "/", permanent: true },
      { source: "/careers", destination: "/career", permanent: true },
      { source: "/work", destination: "/case-studies", permanent: true },
      { source: "/portfolio", destination: "/case-studies", permanent: true },
    ];
  },
};

export default nextConfig;
