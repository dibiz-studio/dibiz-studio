import type { MetadataRoute } from "next";
import { getAllPosts, SITE } from "@/lib/blog";
import { servicePages } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  // Topics with their own landing page are listed once, under the landing page URL (the old /services/... URL redirects).
  const services = servicePages.filter((p) => !p.landingPage).map((p) => ({
    url: `${SITE.url}/services/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const posts = getAllPosts().map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    { url: SITE.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...services,
    { url: `${SITE.url}/web-development`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/global`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/growth-marketing`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/content-production`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/case-studies`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE.url}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/career`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE.url}/privacy-policy`, lastModified: new Date("2026-11-01"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/terms`, lastModified: new Date("2026-11-01"), changeFrequency: "yearly", priority: 0.3 },
    ...posts,
  ];
}
