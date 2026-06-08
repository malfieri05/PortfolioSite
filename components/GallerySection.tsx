"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { galleryImages } from "@/lib/portfolio-data";

interface LightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function Lightbox({ src, alt, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      {/* Prev */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-3xl p-4 z-10"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous image"
      >
        ‹
      </button>

      <div
        className="relative max-w-5xl max-h-[90vh] w-full h-full"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 100vw, 80vw"
          unoptimized
        />
      </div>

      {/* Next */}
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-3xl p-4 z-10"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next image"
      >
        ›
      </button>

      {/* Close */}
      <button
        className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl p-2 z-10"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        ✕
      </button>
    </div>
  );
}

export default function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const items = section.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="bg-[#111214] pt-12 pb-28 md:pt-16 md:pb-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="reveal mb-14 md:mb-20">
          <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.35em] uppercase text-[#07879b] mb-3">
            Portfolio
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,5vw,4rem)] font-light text-ivory leading-tight">
            The Work
          </h2>
          <div className="mt-4 w-12 h-[1px] bg-[#07879b]" />
        </div>

        {/* Masonry gallery */}
        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <div
              key={img.src}
              className="gallery-item reveal group cursor-pointer relative overflow-hidden"
              style={{ transitionDelay: `${(i % 8) * 55}ms` }}
              onClick={() => setLightboxIdx(i)}
              role="button"
              tabIndex={0}
              aria-label={img.alt}
              onKeyDown={(e) => e.key === "Enter" && setLightboxIdx(i)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading={i < 8 ? "eager" : "lazy"}
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  unoptimized
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#07879b]/0 group-hover:bg-[#07879b]/10 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.3em] uppercase text-white border border-white/60 px-3 py-1.5">
                    View
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <Lightbox
          src={galleryImages[lightboxIdx].src}
          alt={galleryImages[lightboxIdx].alt}
          onClose={() => setLightboxIdx(null)}
          onPrev={() =>
            setLightboxIdx((i) =>
              i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length
            )
          }
          onNext={() =>
            setLightboxIdx((i) =>
              i === null ? null : (i + 1) % galleryImages.length
            )
          }
        />
      )}
    </section>
  );
}
