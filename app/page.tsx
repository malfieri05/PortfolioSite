import Nav from "@/components/Nav";
import HeroReel from "@/components/HeroReel";
import GallerySection from "@/components/GallerySection";
import AboutSection from "@/components/AboutSection";
import CreditsSection from "@/components/CreditsSection";
import ResumeSection from "@/components/ResumeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <HeroReel />
      <GallerySection />
      <AboutSection />
      <CreditsSection />
      <ResumeSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
