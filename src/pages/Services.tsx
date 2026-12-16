import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { listServices } from "@/lib/cms-api";
import { getContentIcon } from "@/lib/content-icons";
import { services as staticServices } from "@/data/services-data";

const Services = () => {
  useScrollReveal();
  const { data: cmsServices = [] } = useQuery({
    queryKey: ["services"],
    queryFn: listServices,
  });

  /* Fall back to the catalogue shipped with the app so the page is never
     blank when the CMS has nothing in it yet. */
  const services =
    cmsServices.length > 0
      ? cmsServices.map((s) => ({
          key: s.id,
          slug: s.slug,
          name: s.name,
          shortDesc: s.short_desc,
          cover: s.cover_image_url,
          Icon: getContentIcon(s.icon_key),
        }))
      : staticServices.map((s) => ({
          key: s.slug,
          slug: s.slug,
          name: s.name,
          shortDesc: s.shortDesc,
          cover: s.image as string | undefined,
          Icon: s.icon,
        }));

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <PageHero
        eyebrow="Services"
        title="Capability built for real-world pressure"
        description="We deliver focused services across cybersecurity, platforms, cloud, and enterprise operations - engineered for reliability, speed, and measurable business impact."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => (
            <Link
              key={svc.key}
              to={`/services/${svc.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} group block`}
            >
              <div className="mb-5 aspect-[4/3] overflow-hidden rounded-md bg-navy-3">
                {svc.cover ? (
                  <img
                    src={svc.cover}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-brand/40">
                    <svc.Icon size={40} weight="light" />
                  </div>
                )}
              </div>

              <div className="flex items-baseline gap-3">
                <span className="mono text-[0.6875rem] text-slate-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-head text-h4 font-medium text-foreground transition-colors group-hover:text-brand">
                  {svc.name}
                </h3>
              </div>
              <p className="mt-2 pl-8 text-small leading-relaxed text-slate-2">
                {svc.shortDesc}
              </p>
              <span className="link-arrow mt-4 pl-8 text-meta">
                Learn more <ArrowRight size={14} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
