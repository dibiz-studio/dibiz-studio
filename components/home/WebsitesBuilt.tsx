import Link from "next/link";

/** Home section: live websites and apps we built, linking website and international visitors to the right page. */
const SITES = [
  {
    name: "Drovika",
    url: "drovika.in",
    href: "https://drovika.in",
    tags: ["Website", "Customer & driver apps"],
    desc: "Goods-transport platform for Mumbai: website, two Android apps and the admin panel.",
    img: "/lp/web/7c6a26b8a71b.webp",
    alt: "Drovika website built by Dibiz Studio",
  },
  {
    name: "Signature World",
    url: "signatureworld.in",
    href: "https://signatureworld.in",
    tags: ["Shopify", "Website management"],
    desc: "Menswear store with buy-2-get-1 offers, shoppable videos and category shortcuts.",
    img: "/lp/web/46b4fd16eabd.jpg",
    alt: "Signature World Shopify store built by Dibiz Studio",
  },
  {
    name: "Mindwise",
    url: "mymindwise.com",
    href: "https://mymindwise.com",
    tags: ["Shopify", "Built from scratch"],
    desc: "Brain-food supplement brand, launched with science-led storytelling and scroll design.",
    img: "/lp/web/cb19438541a6.webp",
    alt: "Mindwise website built by Dibiz Studio",
  },
  {
    name: "Bloom Astra",
    url: "bloomastra.com",
    href: "https://bloomastra.com",
    tags: ["Shopify", "Tech partner"],
    desc: "Wellness brand with a quiz product finder, build-your-bundle and shoppable videos.",
    img: "/lp/web/32e0f339851f.webp",
    alt: "Bloom Astra Shopify store built by Dibiz Studio",
  },
  {
    name: "Munchilicious",
    url: "munchilicious.com",
    href: "https://munchilicious.com",
    tags: ["Shopify", "Food & FMCG"],
    desc: "High-protein granola and muesli brand, sold online and in 100+ offline stores.",
    img: "/lp/web/cee36d8c9db0.webp",
    alt: "Munchilicious Shopify store built by Dibiz Studio",
  },
];

export default function WebsitesBuilt() {
  return (
    <section className="wbuilt" aria-labelledby="wbuilt-title">
      <div className="container-x">
        <div className="wbuilt-head">
          <span className="proven-btn">Websites &amp; apps</span>
          <h2 id="wbuilt-title" className="font-display">
            Websites we&apos;ve <span className="wb-acc">built</span>
          </h2>
          <p>Shopify stores, custom websites and mobile apps, designed and built by the same team that runs your content and ads.</p>
        </div>
        <div className="wbuilt-grid">
          {SITES.map((s) => (
            <article key={s.name} className={`wb-card${s.name === "Drovika" ? " wb-wide" : ""}`}>
              <div className="wb-shot">
                <div className="wb-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>{s.url}</span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt={s.alt} loading="lazy" decoding="async" />
              </div>
              <div className="wb-body">
                <ul className="wb-tags">
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                {s.name === "Drovika" && (
                  <ul className="wb-parts">
                    <li><b>Marketing website</b>Multi-language, built in Next.js</li>
                    <li><b>Customer app</b>Live on Google Play</li>
                    <li><b>Driver app</b>Live on Google Play</li>
                    <li><b>Admin panel</b>Bookings, drivers, payouts</li>
                  </ul>
                )}
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="wb-visit" data-cta={`home-visit-${s.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  Visit live site <i aria-hidden="true">↗</i>
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="wbuilt-ctas">
          <Link href="/web-development" className="btn" data-cta="home-web-dev">
            Website &amp; App Development <i aria-hidden="true">→</i>
          </Link>
          <Link href="/global" className="btn-ghost" data-cta="home-global">
            Working with clients abroad <i aria-hidden="true">→</i>
          </Link>
        </div>
      </div>
    </section>
  );
}
