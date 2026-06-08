"use client";

import { useEffect, useRef } from "react";
import { person } from "@/lib/portfolio-data";

export default function ContactSection() {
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
      { threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-[#0d0d0d] section-pad relative overflow-hidden"
    >
      {/* Background teal accent */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #07879b, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="max-w-2xl">
          <div className="reveal mb-14">
            <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.35em] uppercase text-[#07879b] mb-3">
              Contact
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,5vw,4.5rem)] font-light text-ivory leading-tight">
              Let&rsquo;s Work
              <br />
              <em className="italic font-extralight opacity-80">Together</em>
            </h2>
            <div className="mt-4 w-12 h-[1px] bg-[#07879b]" />
          </div>

          <div className="space-y-6">
            {/* Direct */}
            <div className="reveal border-t border-[rgba(135,185,192,0.14)] pt-6" style={{ transitionDelay: "80ms" }}>
              <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.3em] uppercase text-[#07879b] block mb-4">
                Direct Contact
              </span>
              <div className="space-y-3">
                <a
                  href={`mailto:${person.email}`}
                  className="flex items-center gap-4 group"
                  aria-label={`Email ${person.email}`}
                >
                  <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-[#4a5a60] w-36 shrink-0">
                    Email
                  </span>
                  <span className="font-[family-name:var(--font-cormorant)] text-xl text-[#a8b0b5] group-hover:text-[#89b9c0] transition-colors duration-200">
                    {person.email}
                  </span>
                </a>
                <a
                  href={`tel:${person.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-4 group"
                  aria-label={`Call ${person.phone}`}
                >
                  <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-[#4a5a60] w-36 shrink-0">
                    Phone
                  </span>
                  <span className="font-[family-name:var(--font-cormorant)] text-xl text-[#a8b0b5] group-hover:text-[#89b9c0] transition-colors duration-200">
                    {person.phone}
                  </span>
                </a>
                <div className="flex items-center gap-4">
                  <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-[#4a5a60] w-36 shrink-0">
                    Base
                  </span>
                  <span className="font-[family-name:var(--font-cormorant)] text-xl text-[#a8b0b5]">
                    {person.location}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-[#4a5a60] w-36 shrink-0">
                    Secondary Location
                  </span>
                  <span className="font-[family-name:var(--font-cormorant)] text-xl text-[#a8b0b5]">
                    {person.secondaryLocation}
                  </span>
                </div>
              </div>
            </div>

            {/* Agent */}
            <div className="reveal border-t border-[rgba(135,185,192,0.14)] pt-6" style={{ transitionDelay: "160ms" }}>
              <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.3em] uppercase text-[#07879b] block mb-4">
                Represented By
              </span>
              <p className="font-[family-name:var(--font-cormorant)] text-2xl text-ivory">
                {person.agent.name}
              </p>
              <p className="font-[family-name:var(--font-inter)] text-xs text-[#7a848a] mt-0.5 mb-4">
                {person.agent.agency}
              </p>
              <div className="space-y-3">
                <a
                  href={`mailto:${person.agent.email}`}
                  className="flex items-center gap-4 group"
                  aria-label={`Email ${person.agent.email}`}
                >
                  <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-[#4a5a60] w-36 shrink-0">
                    Email
                  </span>
                  <span className="font-[family-name:var(--font-cormorant)] text-xl text-[#a8b0b5] group-hover:text-[#89b9c0] transition-colors duration-200">
                    {person.agent.email}
                  </span>
                </a>
                <a
                  href={`tel:${person.agent.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-4 group"
                  aria-label={`Call ${person.agent.phone}`}
                >
                  <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-[#4a5a60] w-36 shrink-0">
                    Phone
                  </span>
                  <span className="font-[family-name:var(--font-cormorant)] text-xl text-[#a8b0b5] group-hover:text-[#89b9c0] transition-colors duration-200">
                    {person.agent.phone}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
