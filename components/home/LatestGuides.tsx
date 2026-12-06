import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/blog-shared";

// Latest blog posts on the home page: fresh content for visitors and internal links for Google.
export default function LatestGuides() {
  const posts = getAllPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section className="guides" aria-labelledby="guides-title">
      <div className="container-x">
        <div className="guides-head">
          <div>
            <span className="proven-btn">Growth playbooks</span>
            <h2 id="guides-title" className="font-display">
              Guides for D2C founders
            </h2>
          </div>
          <Link href="/blog" className="btn-ghost">
            All articles →
          </Link>
        </div>
        <div className="guides-grid">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="guide-card">
              <span className="guide-cat">{p.category}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <span className="guide-meta">
                {formatDate(p.date)} · {p.readingTime} min read
              </span>
            </Link>
          ))}
        </div>
        <nav className="guides-links" aria-label="Explore Dibiz Studio">
          <span>Explore:</span>
          <Link href="/growth-marketing">Meta ads &amp; growth marketing</Link>
          <Link href="/content-production">Ad films &amp; content production</Link>
          <Link href="/web-development">Shopify &amp; website development</Link>
          <Link href="/case-studies">Client work</Link>
          <Link href="/about">About Dibiz</Link>
        </nav>
      </div>
    </section>
  );
}
