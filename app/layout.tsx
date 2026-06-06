import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://michaelalfieri.com"),
  title: "Michael V. Alfieri — Actor & Model",
  description:
    "Official portfolio of Michael V. Alfieri — Los Angeles-based actor and model with television, commercial, e-commerce, and film experience. Represented by ReFresh Talent Agency.",
  keywords: [
    "Michael Alfieri",
    "actor",
    "model",
    "Los Angeles",
    "portfolio",
    "television",
    "commercial",
    "fashion",
    "ReFresh Talent Agency",
  ],
  authors: [{ name: "Michael V. Alfieri" }],
  openGraph: {
    type: "website",
    title: "Michael V. Alfieri — Actor & Model",
    description:
      "Los Angeles-based actor and model. Television · Commercial · E-Commerce · Film.",
    images: [{ url: "/images/headshot.jpg", width: 800, height: 1000 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael V. Alfieri — Actor & Model",
    description:
      "Los Angeles-based actor and model. Television · Commercial · E-Commerce · Film.",
    images: ["/images/headshot.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <body className="bg-surface antialiased">{children}</body>
    </html>
  );
}
