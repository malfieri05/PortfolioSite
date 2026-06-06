"use client";

import { useEffect, useRef } from "react";
import { credits, skills } from "@/lib/portfolio-data";

const categoryLabel: Record<string, string> = {
  television: "Television",
  modeling: "Modeling",
  commercial: "Commercial",
  film: "Film",
};

export default function CreditsSection() {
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
      id="credits"
      ref={sectionRef}
      className="bg-[#0d0d0d] section-pad"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-16 xl:gap-24">
          {/* Credits */}
          <div>
            <div className="reveal mb-14">
              <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.35em] uppercase text-[#07879b] mb-3">
                Work
              </p>
              <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,4vw,3.8rem)] font-light text-ivory leading-tight">
                Credits
              </h2>
              <div className="mt-4 w-12 h-[1px] bg-[#07879b]" />
            </div>

            <div className="space-y-0">
              {credits.map((c, i) => (
                <div
                  key={`${c.project}-${i}`}
                  className="reveal border-t border-[rgba(135,185,192,0.14)] py-7 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4 group hover:border-[#07879b] transition-colors duration-300"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div>
                    <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.25em] uppercase text-[#07879b] block mb-1">
                      {c.year}
                    </span>
                    <span className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.2em] uppercase text-[#4a5a60] border border-[rgba(135,185,192,0.2)] px-2 py-0.5">
                      {categoryLabel[c.category] ?? c.category}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-ivory group-hover:text-[#89b9c0] transition-colors duration-300">
                      {c.project}
                    </h3>
                    <p className="font-[family-name:var(--font-inter)] text-xs text-[#7a848a] mt-0.5 mb-2">
                      {c.role}
                    </p>
                    <p className="font-[family-name:var(--font-inter)] text-xs leading-[1.75] text-[#5a6368]">
                      {c.detail}
                    </p>
                  </div>
                </div>
              ))}
              <div className="border-t border-[rgba(135,185,192,0.14)]" />
            </div>
          </div>

          {/* Skills sidebar */}
          <div>
            <div className="reveal mb-10">
              <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.35em] uppercase text-[#07879b] mb-3">
                Abilities
              </p>
              <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2rem,3vw,2.8rem)] font-light text-ivory leading-tight">
                Special Skills
              </h2>
              <div className="mt-4 w-12 h-[1px] bg-[#07879b]" />
            </div>

            <ul className="space-y-0">
              {skills.map((skill, i) => (
                <li
                  key={skill}
                  className="reveal border-t border-[rgba(135,185,192,0.14)] py-4 flex items-center gap-4"
                  style={{ transitionDelay: `${(i + credits.length) * 45}ms` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#07879b] shrink-0" />
                  <span className="font-[family-name:var(--font-inter)] text-sm text-[#a8b0b5]">
                    {skill}
                  </span>
                </li>
              ))}
              <li className="border-t border-[rgba(135,185,192,0.14)]" />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
