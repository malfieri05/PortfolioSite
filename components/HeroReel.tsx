"use client";

import { useRef, useEffect } from "react";

export default function HeroReel() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {
      // Autoplay blocked — user must interact first; poster handles it gracefully
    });
  }, []);

  return (
    <section
      id="reel"
      className="relative min-h-screen flex flex-col items-center justify-end overflow-hidden bg-[#0a0a0a]"
    >
      {/* Full-bleed video */}
      <video
        ref={videoRef}
        src="/video/slowmo.mov"
        poster="/images/headshot.jpg"
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        aria-label="Michael Alfieri featured slow-motion reel"
      />

      {/* Cinematic gradient vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(13,13,13,0.35) 0%, transparent 30%, transparent 55%, rgba(13,13,13,0.85) 85%, #0d0d0d 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(13,13,13,0.55) 100%)",
        }}
      />

      {/* Hero copy */}
      <div className="relative z-10 text-center px-6 pb-20 md:pb-28">
        <p
          className="font-[family-name:var(--font-inter)] text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#89b9c0] mb-4 md:mb-6"
        >
          Actor &nbsp;·&nbsp; Model &nbsp;·&nbsp; Los Angeles
        </p>
        <h1
          className="font-[family-name:var(--font-cormorant)] text-[clamp(3.5rem,10vw,8rem)] leading-[0.92] font-light tracking-[0.04em] text-ivory"
        >
          Michael
          <br />
          <em className="not-italic font-extralight italic opacity-90">
            V. Alfieri
          </em>
        </h1>
        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#portfolio"
            className="inline-block px-8 py-3 border border-[rgba(245,240,232,0.5)] text-ivory text-xs tracking-[0.25em] uppercase font-[family-name:var(--font-inter)] hover:bg-ivory hover:text-[#0d0d0d] transition-all duration-300"
          >
            View Portfolio
          </a>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-[#07879b] text-white text-xs tracking-[0.25em] uppercase font-[family-name:var(--font-inter)] hover:bg-[#005675] transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-60">
        <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.3em] uppercase text-ivory">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-ivory/40 animate-pulse" />
      </div>
    </section>
  );
}
