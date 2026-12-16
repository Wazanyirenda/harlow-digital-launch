import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getContentIcon } from "@/lib/content-icons";
import { listIndustriesCms } from "@/lib/cms-api";
import { industries as staticIndustries } from "@/data/industries-data";

const Industries = () => {
  useScrollReveal();
  const { data: cmsIndustries = [] } = useQuery({
    queryKey: ["industries"],
    queryFn: listIndustriesCms,
  });

  /* Static catalogue as the fallback, so the page always has content. */
  const industries =
    cmsIndustries.length > 0
      ? cmsIndustries.map((x) => ({
          key: x.id,
          slug: x.slug,
          name: x.name,
          shortDesc: x.short_desc,
          cover: x.cover_image_url,
          Icon: getContentIcon(x.icon_key),
        }))
      : staticIndustries.map((x) => ({
          key: x.slug,
          slug: x.slug,
          name: x.name,
          shortDesc: x.shortDesc,
          cover: undefined as string | undefined,
          Icon: x.icon,
        }));

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <PageHero
        eyebrow="Industries"
        title="Deep expertise across every sector"
        description="We deliver tailored digital solutions to the industries that power Zambia's economy and shape the future of Sub-Saharan Africa and the UAE."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Link
              key={ind.key}
              to={`/industries/${ind.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} surface surface-interactive group flex flex-col p-7 md:p-8`}
            >
              {ind.cover && (
                <div className="thumb mb-6 aspect-[16/9]">
                  <img src={ind.cover} alt={ind.name} loading="lazy" />
                </div>
              )}

              <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-navy-2 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <ind.Icon size={24} weight="duotone" />
              </span>

              <h3 className="mb-3 font-head text-h4 font-semibold text-foreground transition-colors group-hover:text-brand">
                {ind.name}
              </h3>

              <p className="mb-6 flex-1 text-small leading-relaxed text-slate-2">
                {ind.shortDesc}
              </p>

              <span className="link-arrow mt-auto text-meta">
                Explore <ArrowRight size={14} weight="bold" />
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

export default Industries;
