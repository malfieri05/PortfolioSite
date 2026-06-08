"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { person, profileStatsPages } from "@/lib/portfolio-data";

export default function AboutSection() {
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
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#111214] section-pad"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28 items-center">
          {/* Image column */}
          <div className="reveal relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/headshot.jpg"
                alt="Michael V. Alfieri headshot"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Teal frame accent */}
              <div className="absolute -bottom-4 -right-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] border border-[#07879b] pointer-events-none" />
            </div>
          </div>

          {/* Copy column */}
          <div>
            <div className="reveal">
              <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.35em] uppercase text-[#07879b] mb-3">
                About
              </p>
              <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,4vw,3.8rem)] font-light text-ivory leading-tight mb-8">
                Michael
              </h2>
              <div className="w-12 h-[1px] bg-[#07879b] mb-8" />
            </div>

            <p className="reveal font-[family-name:var(--font-inter)] text-sm leading-[1.85] text-[#a8b0b5] mb-10" style={{ transitionDelay: "80ms" }}>
              {person.statement}
            </p>

            {/* Stat grid */}
            <div className="reveal grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5" style={{ transitionDelay: "160ms" }}>
              {profileStatsPages.flatMap((page) => page.stats).map((item) => (
                <div key={item.label} className="border-t border-[rgba(135,185,192,0.18)] pt-4">
                  <span className="block font-[family-name:var(--font-inter)] text-[9px] tracking-[0.25em] uppercase text-[#07879b] mb-1">
                    {item.label}
                  </span>
                  <span className="font-[family-name:var(--font-cormorant)] text-lg text-ivory font-medium">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Representation */}
            <div className="reveal mt-12 p-6 border border-[rgba(135,185,192,0.18)] bg-[#17191c]" style={{ transitionDelay: "240ms" }}>
              <p className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.3em] uppercase text-[#07879b] mb-3">
                Representation
              </p>
              <p className="font-[family-name:var(--font-cormorant)] text-2xl text-ivory font-medium leading-snug">
                {person.agent.name}
              </p>
              <p className="font-[family-name:var(--font-inter)] text-xs text-[#7a848a] mt-1">
                {person.agent.agency}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
