import SiteHeader from "@/components/SiteHeader";
import { Helmet } from "react-helmet-async";
import Hero from "@/components/Hero";
import PartnersCarousel from "@/components/PartnersCarousel";
import Highlights from "@/components/Highlights";
import LatestNews from "@/components/LatestNews";
import InsideStories from "@/components/InsideStories";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { absolutePublicUrl, getSiteOrigin } from "@/lib/site-url";

const Index = () => {
  useScrollReveal();
  const siteOrigin = getSiteOrigin();
  const canonical = `${siteOrigin}/`;

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Harlow Digital | Technology Consultancy</title>
        <meta
          name="description"
          content="Harlow Digital helps organizations modernize operations, improve security, and build scalable technology systems."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Harlow Digital | Technology Consultancy" />
        <meta
          property="og:description"
          content="Harlow Digital helps organizations modernize operations, improve security, and build scalable technology systems."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={absolutePublicUrl("/logo-black-preview.png")} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Harlow Digital",
            url: siteOrigin,
            logo: absolutePublicUrl("/logo-colored.png"),
            email: "hello@harlowdigital.com",
            telephone: "+260764442745",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Lusaka",
              addressCountry: "ZM",
            },
            sameAs: [],
          })}
        </script>
      </Helmet>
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
