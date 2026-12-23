"use client";

import { useEffect, useRef } from "react";
import { heroReelCol1Videos, heroReelCol2Videos, testimonials, waLink, waMessages } from "@/lib/site-data";

function ReelColumn({ videos, slow, colRef }: { videos: string[]; slow?: boolean; colRef: React.RefObject<HTMLDivElement | null> }) {
  const doubled = [...videos, ...videos];
  return (
    <div className="hero-video-col">
      <div className={`video-track${slow ? " slow" : ""}`} ref={colRef}>
        {doubled.map((src, i) => {
          const isEager = i < videos.length;
          return (
            <div className="reel-card" key={i}>
              <video
                muted
                loop
                playsInline
                autoPlay={isEager}
                preload={isEager ? "auto" : "none"}
                poster={src.replace(/\.mp4$/, ".webp")}
                src={isEager ? src : undefined}
                data-src={isEager ? undefined : src}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lazy-load the duplicated reel videos only once their column scrolls near them
    const reelObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          const src = video.dataset.src;
          if (entry.isIntersecting && src) {
            video.src = src;
            delete video.dataset.src;
            video.play().catch(() => {});
          }
        });
      },
      { rootMargin: "400px" }
    );

    [col1Ref.current, col2Ref.current].forEach((col) => {
      col?.querySelectorAll("video[data-src]").forEach((v) => reelObserver.observe(v));
    });

    return () => reelObserver.disconnect();
  }, []);

  return (
    <section className="hero">
      <div className="arches" />
      <div className="container-x hero-inner">
        <div className="hero-grid">
          <div className="hero-text-col">
            {/* The page's main heading (H1) carries the search keyword; the big line below is the visual headline. */}
            <h1 className="hero-eyebrow" style={{ marginTop: 0 }}>
              <span className="pulse-dot" /> Websites, Content &amp; Performance Marketing Under One Roof in Mumbai
            </h1>
            <p className="hero-title font-display">
              Scaling <span className="brand-highlight">Brands<span className="mega" aria-hidden="true">📣</span></span>
              <br />
              via Content
              <br />
              &amp; Tech.
            </p>
            <p className="hero-what">We build your website, create your content, run your ads and grow your Instagram. One team, one plan.</p>
            <ul className="hero-svcs" aria-label="What we do">
              <li><span className="hs-full">Websites &amp; Apps</span><span className="hs-short" aria-hidden="true">Websites &amp; Apps</span></li>
              <li><span className="hs-full">Content &amp; Ad Creatives</span><span className="hs-short" aria-hidden="true">Content &amp; Reels</span></li>
              <li><span className="hs-full">Performance Marketing</span><span className="hs-short" aria-hidden="true">Performance Ads</span></li>
              <li><span className="hs-full">Social Media &amp; Brand</span><span className="hs-short" aria-hidden="true">Social &amp; Brand</span></li>
            </ul>
            <div className="hero-trust" style={{ flexWrap: "nowrap", gap: "clamp(0.75rem, 3vw, 1.1rem)" }}>
              <div className="hero-trust-avatars" style={{ flexShrink: 0 }}>
                {testimonials.map((t, i) => (
                  <img
                    key={t.img}
                    src={t.img}
                    alt={`${t.role} logo`}
                    title={t.role}
                    style={{
                      width: "clamp(2.1rem, 8vw, 2.6rem)",
                      height: "clamp(2.1rem, 8vw, 2.6rem)",
                      marginLeft: i ? "-0.5rem" : 0,
                      padding: "clamp(3px, 1vw, 4px)",
                      objectFit: "contain",
                      background: "#fff",
                      position: "relative",
                      zIndex: testimonials.length - i,
                    }}
                  />
                ))}
              </div>
              <div className="hero-trust-divider" />
              <div style={{ minWidth: 0 }}>
                <div className="hero-trust-stars">★★★★★</div>
                <div className="hero-trust-sub" style={{ marginTop: 4, lineHeight: 1.35 }}>200+ 5-star reviews from D2C founders</div>
              </div>
            </div>
            <div className="hero-cta-row">
              <a href={waLink(waMessages.hero)} target="_blank" rel="noopener noreferrer" className="btn">
                Schedule a Call ↗
              </a>
              <a href="#work" className="btn-ghost">
                See Our Work
              </a>
            </div>
          </div>
          <div className="hero-images">
            <ReelColumn videos={heroReelCol1Videos} colRef={col1Ref} />
            <ReelColumn videos={heroReelCol2Videos} slow colRef={col2Ref} />
          </div>
        </div>
      </div>
      <div className="capabilities-strip">
  <div className="capabilities-track">
    {[0, 1].map((rep) => (
      <div className="capabilities-inner" key={rep} aria-hidden={rep === 1}>
        <span>Content Production</span>
        <span>Website &amp; App Design</span>
        <span>Performance Marketing</span>
        <span>Brand and Community Building</span>
      </div>
    ))}
  </div>
</div>
      <div className="giant-logo">
        <span>DIBIZ</span>
      </div>
    </section>
  );
}
