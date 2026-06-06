import { person } from "@/lib/portfolio-data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0a0a0a] border-t border-[rgba(135,185,192,0.10)] py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-[family-name:var(--font-cormorant)] text-lg tracking-[0.15em] text-[#3a4245] uppercase">
          {person.name}
        </span>
        <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.25em] uppercase text-[#3a4245]">
          © {year} · Actor & Model · Los Angeles
        </span>
        <a
          href={`mailto:${person.email}`}
          className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-[#07879b] hover:text-[#89b9c0] transition-colors"
        >
          {person.email}
        </a>
      </div>
    </footer>
  );
}
