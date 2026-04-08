import { useQuery } from "@tanstack/react-query";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getServiceBySlug, listServices } from "@/lib/cms-api";
import { getContentIcon } from "@/lib/content-icons";
import { ogImageUrl } from "@/lib/site-url";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  useScrollReveal();

  const { data: service, isLoading } = useQuery({
    queryKey: ["service", slug],
    queryFn: () => getServiceBySlug(slug!),
    enabled: Boolean(slug),
  });
  const { data: services = [] } = useQuery({
    queryKey: ["services"],
    queryFn: listServices,
  });

  if (!slug) return null;

  if (!isLoading && !service) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <section className="py-28 px-6 md:px-[60px] max-w-[1000px] mx-auto text-center">
          <h1 className="font-head text-[42px] font-extrabold text-foreground mb-4">Service not found</h1>
          <p className="text-slate mb-6">This service page does not exist.</p>
          <Link to="/services" className="text-cyan hover:underline">Back to services</Link>
        </section>
        <Footer />
      </div>
    );
  }

  const related = service ? services.filter((item) => item.slug !== service.slug).slice(0, 3) : [];
  const ServiceIcon = getContentIcon(service?.icon_key);

  return (
    <div className="min-h-screen">
      {service && (
        <Helmet>
          <title>{service.name} — Harlow Digital</title>
          <meta name="description" content={service.short_desc} />
          <meta property="og:title" content={`${service.name} — Harlow Digital`} />
          <meta property="og:description" content={service.overview.slice(0, 155)} />
          <meta property="og:type" content="website" />
          <meta property="og:image" content={ogImageUrl(service.cover_image_url)} />
          <meta name="twitter:image" content={ogImageUrl(service.cover_image_url)} />
        </Helmet>
      )}

      <SiteHeader />

      {/* Hero */}
      <section className="pt-24 pb-14 md:pt-32 md:pb-20 px-6 md:px-[60px] max-w-[1400px] mx-auto border-b border-border">
        <Link to="/services" className="text-cyan text-[13px] hover:underline mb-6 inline-block reveal">
          ← All services
        </Link>
        {isLoading && <p className="text-slate">Loading…</p>}
        {service && (
          <>
            {service.cover_image_url && (
              <div className="aspect-[16/9] overflow-hidden rounded-sm border border-border mb-8 reveal">
                <img src={service.cover_image_url} alt={service.name} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="flex items-start gap-4 mb-4 reveal reveal-up">
              <ServiceIcon size={36} weight="duotone" className="text-cyan shrink-0 mt-1" />
              <h1 className="font-head text-[38px] md:text-[54px] font-extrabold leading-[1.08] text-foreground max-w-[780px]">
                {service.name}
              </h1>
            </div>
            <p className="text-slate text-[18px] max-w-[760px] leading-relaxed reveal">{service.overview}</p>
          </>
        )}
      </section>

      {/* Capabilities & Outcomes — hairline grid */}
      {service && (
      <section className="px-6 md:px-[60px] py-16 md:py-20 max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-2 gap-px bg-white/[0.07]">
          <div className="reveal reveal-left bg-[hsl(var(--navy))] p-10">
            <h2 className="font-head text-[14px] font-bold uppercase tracking-wider text-foreground mb-6">What we deliver</h2>
            <ul className="space-y-4">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-3">
                  <CheckCircle size={16} weight="duotone" className="text-cyan shrink-0 mt-0.5" />
                  <span className="text-slate/70 text-[14px] leading-relaxed">{cap}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal reveal-right bg-[hsl(var(--navy))] p-10">
            <h2 className="font-head text-[14px] font-bold uppercase tracking-wider text-foreground mb-6">Business outcomes</h2>
            <ul className="space-y-4">
              {service.outcomes.map((out) => (
                <li key={out} className="flex items-start gap-3">
                  <CheckCircle size={16} weight="duotone" className="text-cyan shrink-0 mt-0.5" />
                  <span className="text-slate/70 text-[14px] leading-relaxed">{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      )}

      {/* Related services — hairline grid */}
      {service && (
      <section className="px-6 md:px-[60px] pb-24 max-w-[1400px] mx-auto">
        <h3 className="font-head text-[22px] font-bold text-foreground mb-2 reveal">Related services</h3>
        <div className="w-10 h-[3px] bg-cyan mb-8 reveal reveal-left" />
        <div className="grid md:grid-cols-3 gap-px bg-white/[0.07]">
          {related.map((item, i) => (
            <Link
              key={item.slug}
              to={`/services/${item.slug}`}
              className={`reveal reveal-up d${i + 1} bg-[hsl(var(--navy))] hover:bg-white/5 transition-colors p-10 group block`}
            >
              {item.cover_image_url && (
                <div className="aspect-[16/9] overflow-hidden rounded-sm border border-border mb-5">
                  <img src={item.cover_image_url} alt={item.name} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex items-start gap-3 mb-3">
                {(() => {
                  const Icon = getContentIcon(item.icon_key);
                  return <Icon size={20} weight="duotone" className="text-cyan shrink-0 mt-0.5" />;
                })()}
                <h4 className="font-head text-[14px] font-bold uppercase tracking-wider text-foreground group-hover:text-cyan transition-colors">
                  {item.name}
                </h4>
              </div>
              <p className="text-slate/70 text-[14px] leading-relaxed pl-8 mb-3">{item.short_desc}</p>
              <span className="pl-8 inline-flex items-center gap-1.5 text-cyan text-[13px] font-semibold group-hover:gap-2.5 transition-all">
                View service <ArrowRight size={13} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      )}

      <Footer />
    </div>
  );
};

export default ServiceDetail;
