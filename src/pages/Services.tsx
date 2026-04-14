import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { listServices } from "@/lib/cms-api";
import { getContentIcon } from "@/lib/content-icons";

const Services = () => {
  useScrollReveal();
  const { data: services = [] } = useQuery({
    queryKey: ["services"],
    queryFn: listServices,
  });

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Services</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Capability built for real-world pressure
          </h1>
          <p className="text-slate text-[18px] max-w-[560px] leading-relaxed">
            We deliver focused services across cybersecurity, platforms, cloud, and enterprise operations - engineered for reliability, speed, and measurable business impact.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.07]">
          {services.map((svc, i) => (
            <Link
              key={svc.id}
              to={`/services/${svc.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} bg-[hsl(var(--navy))] hover:bg-white/5 transition-colors p-10 group block`}
            >
              {svc.cover_image_url && (
                <div className="aspect-[16/9] overflow-hidden rounded-sm border border-border mb-5">
                  <img
                    src={svc.cover_image_url}
                    alt={svc.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="flex items-start gap-3 mb-3">
                {(() => {
                  const Icon = getContentIcon(svc.icon_key);
                  return <Icon size={20} weight="duotone" className="text-cyan shrink-0 mt-0.5" />;
                })()}
                <h3 className="font-head text-[14px] font-bold uppercase tracking-wider text-foreground group-hover:text-cyan transition-colors">
                  {svc.name}
                </h3>
              </div>
              <p className="text-slate/70 text-[14px] leading-relaxed pl-8 mb-4">{svc.short_desc}</p>
              <span className="pl-8 inline-flex items-center gap-1.5 text-cyan text-[13px] font-semibold group-hover:gap-2.5 transition-all">
                Learn more <ArrowRight size={13} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
