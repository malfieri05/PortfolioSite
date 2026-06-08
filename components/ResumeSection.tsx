"use client";

import { useEffect, useRef } from "react";
import { resumeFiles } from "@/lib/portfolio-data";

export default function ResumeSection() {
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
      id="resume"
      ref={sectionRef}
      className="bg-[#111214] section-pad-sm"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-[rgba(135,185,192,0.18)] p-8 md:p-12">
          <div>
            <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.35em] uppercase text-[#07879b] mb-3">
              Download
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2rem,3vw,3rem)] font-light text-ivory leading-tight">
              Resume
            </h2>
            <p className="font-[family-name:var(--font-inter)] text-xs text-[#7a848a] mt-2 max-w-xs leading-[1.7]">
              Acting and modeling resume available to download.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {resumeFiles.map((f) => (
              <a
                key={f.href}
                href={f.href}
                download
                className="inline-flex items-center gap-2.5 px-7 py-3 border border-[rgba(245,240,232,0.4)] text-ivory text-xs tracking-[0.2em] uppercase font-[family-name:var(--font-inter)] hover:bg-ivory hover:text-[#0d0d0d] transition-all duration-300 whitespace-nowrap"
              >
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
                {f.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
