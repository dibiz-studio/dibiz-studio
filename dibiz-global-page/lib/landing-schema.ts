// Structured data (JSON-LD) for the service landing pages: Service + breadcrumb + the page's own FAQ.
// The FAQ is read straight from the landing page markup, so the schema always matches what visitors see.
import { orgRef, SEO } from "@/lib/seo";

const decode = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function faqFromHtml(html: string) {
  const start = html.indexOf('id="faq"');
  if (start < 0) return [];
  const section = html.slice(start, html.indexOf("</section>", start));
  return [...section.matchAll(/<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g)].map((m) => ({
    q: decode(m[1]),
    a: decode(m[2]),
  }));
}

export function landingJsonLd(opts: {
  html: string;
  path: string;
  name: string;
  serviceType: string;
  description: string;
  /** Where the service is offered; defaults to Mumbai / India. */
  areaServed?: object[];
}) {
  const url = `${SEO.url}${opts.path}`;
  const faqs = faqFromHtml(opts.html);
  const data: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: opts.name,
      serviceType: opts.serviceType,
      description: opts.description,
      url,
      provider: orgRef(),
      areaServed: opts.areaServed ?? [{ "@type": "City", name: "Mumbai" }, { "@type": "Country", name: "India" }],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SEO.url },
        { "@type": "ListItem", position: 2, name: opts.name, item: url },
      ],
    },
  ];
  if (faqs.length)
    data.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  return data;
}
