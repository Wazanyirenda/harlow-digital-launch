import SiteHeader from "@/components/SiteHeader";
import { Helmet } from "react-helmet-async";
import Hero from "@/components/Hero";
import PartnersCarousel from "@/components/PartnersCarousel";
import ServicesPanel from "@/components/ServicesPanel";
import SecuritySpotlight from "@/components/SecuritySpotlight";
import SecurityCapabilities from "@/components/SecurityCapabilities";
import ComplianceStrip from "@/components/ComplianceStrip";
import SecurityFaq from "@/components/SecurityFaq";
import Approach from "@/components/Approach";
import IndustriesStrip from "@/components/IndustriesStrip";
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
    <div className="min-h-screen bg-paper">
      <Helmet prioritizeSeoTags>
        <title>Cybersecurity Company in Zambia | Harlow Digital</title>
        <meta
          name="description"
          content="Cybersecurity consultancy in Lusaka, Zambia. Penetration testing, 24/7 managed detection and response, incident response and ISO 27001 readiness for banks, government and enterprises across Sub-Saharan Africa and the UAE."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:site_name" content="Harlow Digital" />
        <meta property="og:title" content="Cybersecurity Company in Zambia | Harlow Digital" />
        <meta
          property="og:description"
          content="Penetration testing, managed detection and response, incident response and ISO 27001 readiness — delivered from Lusaka across Sub-Saharan Africa and the UAE."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={absolutePublicUrl("/logo-black-preview.png")} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cybersecurity Company in Zambia | Harlow Digital" />
        <meta
          name="twitter:description"
          content="Penetration testing, managed detection and response, incident response and ISO 27001 readiness — delivered from Lusaka."
        />

        {/* Typed as a security business so search engines classify the firm
            correctly, with the practice areas named explicitly. */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["Organization", "ProfessionalService"],
            name: "Harlow Digital",
            description:
              "Cybersecurity and technology consultancy providing penetration testing, managed detection and response, incident response and compliance readiness.",
            url: siteOrigin,
            logo: absolutePublicUrl("/logo-colored.png"),
            image: absolutePublicUrl("/logo-black-preview.png"),
            email: "wazama02@gmail.com",
            telephone: "+260764442745",
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Lusaka",
              addressCountry: "ZM",
            },
            areaServed: [
              { "@type": "Country", name: "Zambia" },
              { "@type": "Place", name: "Sub-Saharan Africa" },
              { "@type": "Country", name: "United Arab Emirates" },
            ],
            knowsAbout: [
              "Cybersecurity",
              "Penetration testing",
              "Managed detection and response",
              "Incident response",
              "ISO/IEC 27001",
              "PCI DSS",
              "Cloud security",
              "Security architecture",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Cybersecurity services",
              itemListElement: [
                "Penetration testing",
                "Vulnerability assessment",
                "Incident response",
                "Managed detection and response",
                "Security architecture review",
                "Compliance readiness",
                "Cloud security posture",
                "Security awareness training",
              ].map((n) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: n },
              })),
            },
            sameAs: [],
          })}
        </script>
      </Helmet>
      <SiteHeader overlay />
      <div className="shell pt-3">
        <Hero />
      </div>
      <ServicesPanel />
      <SecuritySpotlight />
      <SecurityCapabilities />
      <ComplianceStrip />
      <IndustriesStrip />
      <Approach />
      <SecurityFaq />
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
