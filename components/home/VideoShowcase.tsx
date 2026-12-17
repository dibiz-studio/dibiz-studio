"use client";

import { useEffect, useRef } from "react";
import FadeUp from "@/components/FadeUp";
import { showcaseVideos } from "@/lib/site-data";

export default function VideoShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const filmstrip = filmstripRef.current;
    if (!track || !filmstrip) return;

    const filmObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            if (!video.src && video.dataset.src) {
              video.src = video.dataset.src;
              video.load();
            }
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { root: filmstrip, rootMargin: "200px", threshold: 0.1 }
    );

    // The film observer watches the strip (not the page), so on its own it would load these
    // videos as soon as the home page opens. Wait until the section is close to the screen.
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          track.querySelectorAll("video").forEach((v) => filmObserver.observe(v));
          sectionObserver.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    sectionObserver.observe(filmstrip);

    // Tap a labelled card to hear it: only one video plays with sound, and the strip stops
    // moving while it does. Tap it again (or another card) to go back to silent.
    const onClick = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".film-card.has-sound");
      if (!card) return;
      const video = card.querySelector("video");
      if (!video) return;
      const turnOn = video.muted;
      track.querySelectorAll<HTMLElement>(".film-card").forEach((c) => {
        c.classList.remove("sound-on");
        const v = c.querySelector("video");
        if (v) v.muted = true;
      });
      if (turnOn) {
        if (!video.src && video.dataset.src) video.src = video.dataset.src;
        video.muted = false;
        video.currentTime = 0;
        video.play().catch(() => {});
        card.classList.add("sound-on");
      }
      filmstrip.classList.toggle("is-listening", turnOn);
    };
    track.addEventListener("click", onClick);

    return () => {
      track.removeEventListener("click", onClick);
      sectionObserver.disconnect();
      filmObserver.disconnect();
    };
  }, []);

  const doubled = [...showcaseVideos, ...showcaseVideos];

  return (
    <section className="showcase" id="work">
      <FadeUp className="container-x showcase-head">
        <span className="proven-btn">Our Proven Process</span>
       <h2 className="font-display">
  <span style={{ color: "var(--accent)" }}>Brands</span> That Didn&apos;t Just Launch They Took Off
</h2>
        <p>High-converting video creatives shot for fast-growing D2C brands. Real results. Real scale.</p>
        <p className="showcase-hint">
          <span aria-hidden="true">🔊</span> Tap a labelled video to watch it with sound
        </p>
      </FadeUp>
      <div className="filmstrip" ref={filmstripRef}>
        <div className="filmstrip-track" ref={trackRef}>
          {doubled.map((v, i) => {
            const labelled = Boolean(v.brand);
            return (
              <div
                className={`film-card${labelled ? " has-sound" : ""}`}
                key={i}
                aria-hidden={i >= showcaseVideos.length || undefined}
              >
                <video muted loop playsInline preload="none" data-src={v.src} poster={v.poster} />
                {labelled && (
                  <>
                    <span className="film-sound" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 5 6 9H3v6h3l5 4V5z" />
                        <path className="wave" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
                        <path className="mute" d="m16 9 6 6M22 9l-6 6" />
                      </svg>
                    </span>
                    <span className="film-label">
                      <b>{v.brand}</b>
                      <span>{v.title}</span>
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
