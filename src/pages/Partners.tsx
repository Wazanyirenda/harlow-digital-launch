import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import EmptyState from "@/components/EmptyState";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useQuery } from "@tanstack/react-query";
import { ArrowSquareOut } from "@phosphor-icons/react";
import { listPartners } from "@/lib/cms-api";

const Partners = () => {
  useScrollReveal();
  const { data: partners = [] } = useQuery({
    queryKey: ["partners", "page"],
    queryFn: listPartners,
  });
  return (
    <div className="min-h-screen">
      <Seo
        title="Partners"
        description="Harlow Digital works with private companies, public institutions and development organizations across Zambia to deliver secure, practical and scalable digital outcomes."
        path="/partners"
      />
      <SiteHeader />

      <PageHero
        eyebrow="Partners"
        title="Building with trusted institutions across Zambia"
        description="We collaborate with private companies, public institutions, and development organizations to deliver secure, practical, and scalable digital outcomes."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        {partners.length === 0 ? (
          <EmptyState
            title="Our partner network is being published."
            body="We work with private companies, public institutions and development organizations across the region. Details of those relationships will appear here."
          />
        ) : (
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
            {partners.map((partner, i) => (
              <a
                key={partner.id}
                href={partner.website_url || undefined}
                target={partner.website_url ? "_blank" : undefined}
                rel={partner.website_url ? "noreferrer" : undefined}
                className={`reveal reveal-up d${(i % 3) + 1} bg-white hover:bg-navy-2 transition-colors p-10 block`}
              >
                <div className="h-20 md:h-24 flex items-center mb-5">
                  {partner.logo_url ? (
                    <img
                      src={partner.logo_url}
                      alt={partner.name}
                      className="max-h-16 md:max-h-[72px] w-auto max-w-[min(100%,280px)] object-contain"
                    />
                  ) : (
                    <h3 className="font-head text-[16px] font-bold text-foreground">{partner.name}</h3>
                  )}
                </div>
                <p className="text-small leading-relaxed text-slate-2">{partner.name}</p>
                {partner.website_url && (
                  <span className="link-arrow mt-5 text-meta">
                    Visit site <ArrowSquareOut size={13} weight="bold" />
                  </span>
                )}
              </a>
            ))}
          </div>
        )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partners;
