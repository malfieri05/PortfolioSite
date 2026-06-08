import Nav from "@/components/Nav";
import HeroReel from "@/components/HeroReel";
import GallerySection from "@/components/GallerySection";
import CreditsSection from "@/components/CreditsSection";
import ResumeSection from "@/components/ResumeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://mikealfieri.com/#person",
        name: "Michael V. Alfieri",
        alternateName: "Michael Alfieri",
        url: "https://mikealfieri.com",
        image: "https://mikealfieri.com/images/headshot.jpg",
        jobTitle: ["Actor", "Model"],
        homeLocation: {
          "@type": "Place",
          name: "Los Angeles, CA",
        },
        knowsAbout: [
          "Television acting",
          "Commercial acting",
          "Film acting",
          "E-commerce modeling",
          "Athletic modeling",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://mikealfieri.com/#website",
        url: "https://mikealfieri.com",
        name: "Michael V. Alfieri Portfolio",
        publisher: {
          "@id": "https://mikealfieri.com/#person",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": "https://mikealfieri.com/#profile-page",
        url: "https://mikealfieri.com",
        name: "Michael V. Alfieri Actor and Model Portfolio",
        mainEntity: {
          "@id": "https://mikealfieri.com/#person",
        },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Nav />
      <HeroReel />
      <GallerySection />
      <CreditsSection />
      <ResumeSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
