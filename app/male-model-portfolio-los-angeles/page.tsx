import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Male Model Portfolio Los Angeles",
  description:
    "Male model portfolio page for Michael V. Alfieri featuring commercial, athletic, and e-commerce modeling work in Los Angeles.",
  alternates: {
    canonical: "/male-model-portfolio-los-angeles",
  },
};

export default function MaleModelPortfolioPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-24 text-[#d7dde1]">
      <h1 className="text-4xl font-[family-name:var(--font-cormorant)] mb-6 text-ivory">
        Male Model Portfolio in Los Angeles
      </h1>
      <p className="text-base leading-8 mb-6">
        Michael V. Alfieri is a Los Angeles male model with campaign experience
        in commercial, fitness, and e-commerce categories. He has modeled for
        lifestyle and apparel brands and is available for new bookings.
      </p>
      <p className="text-base leading-8 mb-6">
        Measurements include height 6&apos;1&quot;, weight 190 lbs, chest
        40&quot;, waist 33&quot;, inseam 32&quot;, and shoe size 11. Michael is
        represented by ReFresh Talent Agency.
      </p>
      <p className="text-base leading-8">
        To view image galleries, credits, and contact details, visit the main
        portfolio homepage at
        <Link href="/" className="text-[#89b9c0] hover:text-ivory transition-colors ml-1">
          mikealfieri.com
        </Link>
        .
      </p>
    </main>
  );
}
