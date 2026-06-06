"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Reel", href: "#reel" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Credits", href: "#credits" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0d0d0dcc] backdrop-blur-md border-b border-[rgba(135,185,192,0.12)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 md:h-20">
        {/* Wordmark */}
        <a
          href="#reel"
          className="font-[family-name:var(--font-cormorant)] text-xl md:text-2xl tracking-[0.18em] text-ivory uppercase font-light"
        >
          Michael Alfieri
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-[family-name:var(--font-inter)] text-xs tracking-[0.2em] uppercase text-[#7a848a] hover:text-ivory transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile burger */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setOpen(!open)}
        >
          <span
            className={`block w-6 h-[1px] bg-ivory transition-all duration-300 ${open ? "rotate-45 translate-y-[6px]" : ""}`}
          />
          <span
            className={`block w-6 h-[1px] bg-ivory transition-all duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-[1px] bg-ivory transition-all duration-300 ${open ? "-rotate-45 -translate-y-[6px]" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        } bg-[#0d0d0df0] backdrop-blur-md border-b border-[rgba(135,185,192,0.12)]`}
      >
        <ul className="flex flex-col px-6 pb-6 gap-5 pt-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-[family-name:var(--font-inter)] text-xs tracking-[0.2em] uppercase text-[#7a848a] hover:text-ivory transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
