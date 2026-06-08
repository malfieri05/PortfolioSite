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
  metadataBase: new URL("https://mikealfieri.com"),
  title: {
    default: "Michael V. Alfieri | Actor & Model in Los Angeles",
    template: "%s | Michael V. Alfieri",
  },
  description:
    "Official portfolio of Michael V. Alfieri, Los Angeles actor and model represented by ReFresh Talent Agency. Television, commercial, e-commerce, and film credits.",
  keywords: [
    "Michael Alfieri",
    "Michael V. Alfieri",
    "actor",
    "model",
    "Los Angeles actor",
    "Los Angeles model",
    "commercial model",
    "male model Los Angeles",
    "actor portfolio",
    "model portfolio",
    "Los Angeles",
    "television",
    "commercial",
    "fashion",
    "ReFresh Talent Agency",
  ],
  authors: [{ name: "Michael V. Alfieri" }],
  creator: "Michael V. Alfieri",
  publisher: "Michael V. Alfieri",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://mikealfieri.com",
    siteName: "Michael V. Alfieri Portfolio",
    locale: "en_US",
    title: "Michael V. Alfieri | Actor & Model in Los Angeles",
    description:
      "Los Angeles actor and model portfolio with television, commercial, e-commerce, and film credits.",
    images: [{ url: "/images/headshot.jpg", width: 800, height: 1000 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael V. Alfieri | Actor & Model in Los Angeles",
    description:
      "Los Angeles actor and model portfolio with television, commercial, e-commerce, and film credits.",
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
