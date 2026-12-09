import { marked } from "marked";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd, orgRef, SEO } from "@/lib/seo";
import { LEGAL_UPDATED, LEGAL_UPDATED_ISO } from "@/lib/legal";

/** Shared layout for the Privacy Policy and Terms of Use pages. The text comes from lib/legal.ts. */
export default function LegalPage({ label, title, accent, path, description, markdown }: {
  label: string; title: string; accent: string; path: string; description: string; markdown: string;
}) {
  const html = marked.parse(markdown, { async: false }) as string;
  const schema = [
    { "@context": "https://schema.org", "@type": "WebPage", url: `${SEO.url}${path}`, name: `${title} ${accent}`.trim(), description, dateModified: LEGAL_UPDATED_ISO, publisher: orgRef() },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SEO.url },
      { "@type": "ListItem", position: 2, name: label, item: `${SEO.url}${path}` },
    ] },
  ];
  return (
    <>
      <JsonLd data={schema} />
      <div className="grain" />
      <Header />
      <main className="page-simple">
        <section className="ps-hero container-x">
          <span className="proven-btn">{label}</span>
          <h1 className="font-display">{title} <span className="ps-acc">{accent}</span></h1>
          <p className="ps-lead">Last updated: <time dateTime={LEGAL_UPDATED_ISO}>{LEGAL_UPDATED}</time></p>
        </section>
        <section className="container-x">
          <article className="ps-legal" dangerouslySetInnerHTML={{ __html: html }} />
        </section>
      </main>
      <Footer />
    </>
  );
}
