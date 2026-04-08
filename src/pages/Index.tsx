import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import PartnersCarousel from "@/components/PartnersCarousel";
import Highlights from "@/components/Highlights";
import LatestNews from "@/components/LatestNews";
import InsideStories from "@/components/InsideStories";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Index = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <Hero />
      <PartnersCarousel />
      <Highlights />
      <LatestNews />
      <InsideStories />
      <CTABanner />
      <Footer />
    </div>
  );
};

export default Index;
