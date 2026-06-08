import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Los Angeles Actor and Model Portfolio",
  description:
    "Casting-focused profile for Michael V. Alfieri, a Los Angeles actor and model with television, commercial, e-commerce, and film experience.",
  alternates: {
    canonical: "/los-angeles-actor-model",
  },
};

export default function LosAngelesActorModelPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-24 text-[#d7dde1]">
      <h1 className="text-4xl font-[family-name:var(--font-cormorant)] mb-6 text-ivory">
        Los Angeles Actor and Model
      </h1>
      <p className="text-base leading-8 mb-6">
        Michael V. Alfieri is a Los Angeles-based actor and model represented by
        ReFresh Talent Agency. His work includes television, commercial, film,
        and e-commerce campaigns.
      </p>
      <p className="text-base leading-8 mb-6">
        Credits include projects with Columbia Sportswear, Euphoria, Justice
        Central TV, and Delphi. Michael brings athletic presence, on-camera
        confidence, and production professionalism.
      </p>
      <p className="text-base leading-8">
        For bookings and casting inquiries, contact ReFresh Talent Agency or
        visit the main portfolio homepage at
        <Link href="/" className="text-[#89b9c0] hover:text-ivory transition-colors ml-1">
          mikealfieri.com
        </Link>
        .
      </p>
    </main>
  );
}
