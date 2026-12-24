import type { MetadataRoute } from "next";
import { SEO } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${SEO.url}/sitemap.xml`,
    // No "host" line: Google ignores it and flags a warning. The canonical domain is set by the canonical tags and redirects.
  };
}
