"use client";

import { useState } from "react";
import Image from "next/image";
import { person, profileStatsPages } from "@/lib/portfolio-data";

function ContactCard({
  label,
  name,
  subtitle,
  email,
  phone,
}: {
  label: string;
  name: string;
  subtitle: string;
  email: string;
  phone: string;
}) {
  return (
    <div className="h-full p-6 border border-[rgba(135,185,192,0.18)] bg-[#17191c]">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-5 sm:items-end h-full">
        <div>
          <p className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.3em] uppercase text-[#07879b] mb-3">
            {label}
          </p>
          <p className="font-[family-name:var(--font-cormorant)] text-2xl text-ivory font-medium leading-snug">
            {name}
          </p>
          <p className="font-[family-name:var(--font-inter)] text-xs text-[#7a848a] mt-1">
            {subtitle}
          </p>
        </div>

        <div className="space-y-2 sm:text-right">
          <a
            href={`mailto:${email}`}
            className="block font-[family-name:var(--font-inter)] text-xs text-[#a8b0b5] hover:text-[#89b9c0] transition-colors"
          >
            {email}
          </a>
          <a
            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
            className="block font-[family-name:var(--font-cormorant)] text-xl text-ivory hover:text-[#89b9c0] transition-colors"
          >
            {phone}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function HeroReel() {
  const [statsPage, setStatsPage] = useState(0);
  const pageCount = profileStatsPages.length;

  const goToPrevStatsPage = () => {
    setStatsPage((current) => (current === 0 ? pageCount - 1 : current - 1));
  };

  const goToNextStatsPage = () => {
    setStatsPage((current) => (current === pageCount - 1 ? 0 : current + 1));
  };

  return (
    <section id="reel" className="bg-[#111214] pt-20 md:pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-start">
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[828/1243] overflow-hidden">
              <Image
                src="/images/headshot.jpg"
                alt="Michael V. Alfieri headshot"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-4 border border-[#07879b]/30 pointer-events-none" />
            </div>
          </div>

          <div>
            <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.35em] uppercase text-[#07879b] mb-3">
              About
            </p>
            <h1 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,4vw,3.8rem)] font-light text-ivory leading-tight mb-6">
              Michael
            </h1>
            <div className="w-12 h-[1px] bg-[#07879b] mb-6" />

            <p className="font-[family-name:var(--font-inter)] text-sm leading-[1.7] text-[#a8b0b5] mb-8">
              {person.statement}
            </p>

            <div
              className="flex items-center justify-center gap-3 mb-4"
              aria-label="Measurements pages"
            >
              <button
                type="button"
                onClick={goToPrevStatsPage}
                aria-label="Previous measurements page"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(135,185,192,0.28)] text-[#89b9c0] hover:text-ivory hover:border-[rgba(245,240,232,0.35)] transition-all duration-300"
              >
                ←
              </button>
              <p className="min-w-[132px] text-center font-[family-name:var(--font-inter)] text-[11px] tracking-[0.32em] uppercase text-[#07879b] transition-opacity duration-300">
                {statsPage === 0 ? "Measurements" : "Profile"}
              </p>
              <button
                type="button"
                onClick={goToNextStatsPage}
                aria-label="Next measurements page"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(135,185,192,0.28)] text-[#89b9c0] hover:text-ivory hover:border-[rgba(245,240,232,0.35)] transition-all duration-300"
              >
                →
              </button>
            </div>

            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${statsPage * 100}%)` }}
              >
                {profileStatsPages.map((page) => (
                  <div
                    key={page.title}
                    className="w-full shrink-0 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4"
                    aria-hidden={profileStatsPages[statsPage].title !== page.title}
                  >
                    {page.stats.map((item) => (
                      <div key={item.label} className="border-t border-[rgba(135,185,192,0.18)] pt-3">
                        <span className="block font-[family-name:var(--font-inter)] text-[9px] md:text-[10px] tracking-[0.25em] uppercase text-[#07879b] mb-1">
                          {item.label}
                        </span>
                        <span className="font-[family-name:var(--font-cormorant)] text-[1.4rem] md:text-[1.5rem] leading-tight text-ivory font-medium">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-stretch">
          <ContactCard
            label="Direct Contact"
            name={person.name}
            subtitle={`${person.location} / ${person.secondaryLocation}`}
            email={person.email}
            phone={person.phone}
          />
          <ContactCard
            label="Representation"
            name={person.agent.name}
            subtitle={person.agent.agency}
            email={person.agent.email}
            phone={person.agent.phone}
          />
        </div>

        <div className="mt-7 flex justify-center">
          <a
            href="#portfolio"
            className="inline-block px-8 py-3 bg-[#07879b] text-white text-xs tracking-[0.25em] uppercase font-[family-name:var(--font-inter)] hover:bg-[#005675] transition-all duration-300"
          >
            View Portfolio
          </a>
        </div>

        <div className="mt-5 flex flex-col items-center gap-2 animate-pulse">
          <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.3em] uppercase text-[#7a848a]">
            Scroll
          </span>
          <span className="text-[#89b9c0] text-lg leading-none" aria-hidden="true">
            ↓
          </span>
        </div>
      </div>
    </section>
  );
}
