import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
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
      <SiteHeader />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Partners</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[760px] mb-6">
            Building with trusted institutions across Zambia
          </h1>
          <p className="text-slate text-[18px] max-w-[700px] leading-relaxed">
            We collaborate with private companies, public institutions, and development organizations to deliver secure, practical, and scalable digital outcomes.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        {partners.length === 0 ? (
          <p className="text-slate text-[14px]">
            Partner logos and links are managed in Supabase. Add rows in{" "}
            <code className="text-cyan/90">partner_companies</code> or use the admin Partners section.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/[0.07]">
            {partners.map((partner, i) => (
              <a
                key={partner.id}
                href={partner.website_url || undefined}
                target={partner.website_url ? "_blank" : undefined}
                rel={partner.website_url ? "noreferrer" : undefined}
                className={`reveal reveal-up d${(i % 3) + 1} bg-[hsl(var(--navy))] hover:bg-white/5 transition-colors p-10 block`}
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
                <p className="text-slate/70 text-[14px] leading-relaxed">{partner.name}</p>
                {partner.website_url && (
                  <span className="inline-flex items-center gap-1.5 mt-4 text-cyan text-[13px] font-semibold">
                    Visit site <ArrowSquareOut size={13} weight="bold" />
                  </span>
                )}
              </a>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Partners;
