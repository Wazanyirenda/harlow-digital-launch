import { useQuery } from "@tanstack/react-query";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { useArticleSeo } from "@/components/Seo";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getServiceBySlug, listServices } from "@/lib/cms-api";
import { getContentIcon } from "@/lib/content-icons";
import { services as staticServices } from "@/data/services-data";
import { serviceDetail } from "@/data/service-detail-data";
import PageSection, { SpecList, StepList } from "@/components/PageSection";
import CTABanner from "@/components/CTABanner";
import { ogImageUrl } from "@/lib/site-url";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  useScrollReveal();

  const { data: cmsService, isLoading } = useQuery({
    queryKey: ["service", slug],
    queryFn: () => getServiceBySlug(slug!),
    enabled: Boolean(slug),
  });

  const { data: cmsServices = [] } = useQuery({
    queryKey: ["services"],
    queryFn: listServices,
  });

  /* The services list falls back to the catalogue shipped with the app, so the
     detail pages it links to must resolve from the same source. Without this,
     every /services/<slug> link 404s while the CMS is empty. */
  const fallback = slug && staticServices.find((x) => x.slug === slug);
  const fallbackService = fallback && {
    id: fallback.slug,
    slug: fallback.slug,
    name: fallback.name,
    short_desc: fallback.shortDesc,
    overview: fallback.overview,
    capabilities: fallback.capabilities,
    outcomes: fallback.outcomes,
    cover_image_url: null,
    icon_key: null,
  };

  const service = cmsService ?? (isLoading ? undefined : fallbackService);
  const services =
    cmsServices.length > 0
      ? cmsServices
      : staticServices.map((x) => ({
          id: x.slug,
          slug: x.slug,
          name: x.name,
          short_desc: x.shortDesc,
          cover_image_url: null,
          icon_key: null,
        }));

  useArticleSeo({
    title: service?.name ? `${service.name} in Zambia` : undefined,
    description: service?.short_desc,
    path: `/services/${slug}`,
    image: service?.cover_image_url,
    article: false,
  });

  const detail = slug ? serviceDetail[slug] : undefined;

  if (!slug) return null;

  if (!isLoading && !service) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <section className="py-28 px-6 md:px-[60px] max-w-[1000px] mx-auto text-center">
          <h1 className="font-display text-h1 text-foreground mb-4">Service not found</h1>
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

      <SiteHeader />

      {/* Hero */}
      <section className="shell pt-3">
        <div className="block block-white mx-auto max-w-[var(--container)] p-7 md:p-10 lg:p-14">
          <Link to="/services" className="reveal link-arrow mb-7 flex w-fit text-meta">
            ← All services
          </Link>
          {isLoading && <p className="text-slate">Loading…</p>}
          {service && (
            <>
              {service.cover_image_url && (
                <div className="thumb reveal mb-9 aspect-[21/9]">
                  <img src={service.cover_image_url} alt="" loading="lazy" />
                </div>
              )}
              <p className="eyebrow reveal mb-5 flex w-fit text-sage-deep">Service</p>
              <h1 className="reveal mb-6 max-w-[20ch] text-h1 text-foreground">
                {service.name}
              </h1>
              <p className="reveal max-w-[52ch] text-lead leading-relaxed text-slate">
                {service.overview}
              </p>
            </>
          )}
        </div>
      </section>

      {/* Capabilities & Outcomes — hairline grid */}
      {service && (
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="reveal block border border-border p-7 md:p-9">
              <p className="eyebrow mb-5 text-sage-deep">What we deliver</p>
              <ul>
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-3 border-t border-border py-3.5 text-small leading-relaxed text-slate last:border-b"
                  >
                    <CheckCircle size={16} weight="duotone" className="mt-0.5 shrink-0 text-sage-deep" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal reveal-right on-ink block block-ink p-7 md:p-9">
              <p className="eyebrow mb-5">Business outcomes</p>
              <ul>
                {service.outcomes.map((out) => (
                  <li
                    key={out}
                    className="flex items-start gap-3 border-t border-white/15 py-3.5 text-small leading-relaxed text-white/85 last:border-b"
                  >
                    <CheckCircle size={16} weight="duotone" className="mt-0.5 shrink-0 text-white" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      )}


      {detail && (
        <>
          <PageSection
            eyebrow="At a glance"
            title="What this engagement looks like."
          >
            <SpecList items={detail.specs} />
          </PageSection>

          <PageSection
            eyebrow="How it runs"
            title="Four stages, agreed before we start."
            split
          >
            <StepList steps={detail.process} />
          </PageSection>

          <PageSection
            eyebrow="What you receive"
            title="Deliverables, not impressions."
            tone="ink"
          >
            <ul className="grid gap-x-10 md:grid-cols-2">
              {detail.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-3 border-t border-white/15 py-4 text-small leading-relaxed text-white/85 last:border-b md:last:border-b-0"
                >
                  <CheckCircle size={16} weight="duotone" className="mt-0.5 shrink-0 text-white" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-white/15 pt-8">
              <p className="eyebrow mb-4">Most often bought by</p>
              <div className="flex flex-wrap gap-2">
                {detail.sectors.map((sec) => (
                  <span
                    key={sec}
                    className="rounded-full bg-white/10 px-3.5 py-1.5 text-meta text-white/85"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            </div>
          </PageSection>

          <PageSection
            eyebrow="Before you engage"
            title="Questions we are asked about this service."
            split
          >
            <ul>
              {detail.faqs.map((f) => (
                <li key={f.q} className="border-t border-border py-6 last:border-b">
                  <h3 className="mb-2 text-h4 text-foreground">{f.q}</h3>
                  <p className="max-w-[62ch] text-small leading-relaxed text-slate">
                    {f.a}
                  </p>
                </li>
              ))}
            </ul>
          </PageSection>
        </>
      )}

      {/* Related services — hairline grid */}
      {service && (
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        <h2 className="reveal mb-9 text-h2 text-foreground">Related services</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item, i) => (
            <Link
              key={item.slug}
              to={`/services/${item.slug}`}
              className={`reveal reveal-up d${i + 1} group block border border-border p-7 transition-colors hover:bg-paper-2`}
            >
              {item.cover_image_url && (
                <div className="thumb mb-5 aspect-[16/9]">
                  <img src={item.cover_image_url} alt="" loading="lazy" />
                </div>
              )}
              <div className="mb-2">

                <h3 className="text-h4 text-foreground">
                  {item.name}
                </h3>
              </div>
              <p className="mb-4 text-small leading-relaxed text-slate">{item.short_desc}</p>
              <span className="link-arrow mt-auto text-meta">
                View service <ArrowRight size={13} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
        </div>
      </section>
      )}

      <CTABanner />
      <Footer />
    </div>
  );
};

export default ServiceDetail;
