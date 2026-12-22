import { useQuery } from "@tanstack/react-query";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { useArticleSeo } from "@/components/Seo";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getContentIcon } from "@/lib/content-icons";
import { getIndustryBySlug, listIndustriesCms } from "@/lib/cms-api";
import { ogImageUrl } from "@/lib/site-url";
import { industries as staticIndustries } from "@/data/industries-data";
import { industryDetail } from "@/data/industry-detail-data";
import { services as allServices } from "@/data/services-data";
import PageSection, { SpecList, StepList } from "@/components/PageSection";
import CTABanner from "@/components/CTABanner";

const IndustryDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  useScrollReveal();

  const { data: cmsIndustry, isLoading } = useQuery({
    queryKey: ["industry", slug],
    queryFn: () => getIndustryBySlug(slug!),
    enabled: Boolean(slug),
  });

  const { data: cmsIndustries = [] } = useQuery({
    queryKey: ["industries"],
    queryFn: listIndustriesCms,
  });

  /* Same reasoning as the services detail page: the listing falls back to the
     static catalogue, so the detail pages must resolve from it too. */
  const fallback = slug && staticIndustries.find((x) => x.slug === slug);
  const fallbackIndustry = fallback && {
    id: fallback.slug,
    slug: fallback.slug,
    name: fallback.name,
    short_desc: fallback.shortDesc,
    overview: fallback.overview,
    solutions: fallback.solutions,
    outcomes: fallback.outcomes,
    cover_image_url: null,
    icon_key: null,
  };

  const industry = cmsIndustry ?? (isLoading ? undefined : fallbackIndustry);
  const industries =
    cmsIndustries.length > 0
      ? cmsIndustries
      : staticIndustries.map((x) => ({
          id: x.slug,
          slug: x.slug,
          name: x.name,
          short_desc: x.shortDesc,
          cover_image_url: null,
          icon_key: null,
        }));

  useArticleSeo({
    title: industry?.name ? `Cybersecurity for ${industry.name}` : undefined,
    description: industry?.short_desc,
    path: `/industries/${slug}`,
    image: industry?.cover_image_url,
    article: false,
  });

  const detail = slug ? industryDetail[slug] : undefined;

  if (!slug) return null;

  if (!isLoading && !industry) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <section className="py-28 px-6 md:px-[60px] max-w-[1000px] mx-auto text-center">
          <h1 className="font-display text-h1 text-foreground mb-4">Industry not found</h1>
          <p className="text-slate mb-6">This industry page does not exist.</p>
          <Link to="/industries" className="text-cyan hover:underline">Back to industries</Link>
        </section>
        <Footer />
      </div>
    );
  }

  const related = industry ? industries.filter((item) => item.slug !== industry.slug).slice(0, 3) : [];
  const IndustryIcon = getContentIcon(industry?.icon_key);

  return (
    <div className="min-h-screen">

      <SiteHeader />

      {/* Hero */}
      <section className="shell pt-3">
        <div className="block block-white mx-auto max-w-[var(--container)] p-7 md:p-10 lg:p-14">
          <Link to="/industries" className="reveal link-arrow mb-7 flex w-fit text-meta">
            ← All industries
          </Link>
          {isLoading && <p className="text-slate">Loading…</p>}
          {industry && (
            <>
              {industry.cover_image_url && (
                <div className="thumb reveal mb-9 aspect-[21/9]">
                  <img src={industry.cover_image_url} alt="" loading="lazy" />
                </div>
              )}
              <p className="eyebrow reveal mb-5 flex w-fit text-sage-deep">Industry</p>
              <h1 className="reveal mb-6 max-w-[20ch] text-h1 text-foreground">
                {industry.name}
              </h1>
              <p className="reveal max-w-[52ch] text-lead leading-relaxed text-slate">
                {industry.overview}
              </p>
            </>
          )}
        </div>
      </section>

      {/* Solutions & Outcomes — hairline grid */}
      {industry && (
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="reveal block border border-border p-7 md:p-9">
              <p className="eyebrow mb-5 text-sage-deep">What we deliver</p>
              <ul>
                {industry.solutions.map((cap) => (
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
                {industry.outcomes.map((out) => (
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
            eyebrow="Regulatory context"
            title="What this sector answers to."
            lead="Indicative, not exhaustive — your own obligations depend on your licences, your markets and the data you hold. We confirm them during scoping."
            tone="ink"
          >
            <SpecList tone="ink" items={detail.regulatory} />
          </PageSection>

          <PageSection
            eyebrow="Pressure points"
            title="What tends to be the real problem here."
            split
          >
            <StepList steps={detail.pressures} />
          </PageSection>

          <PageSection
            eyebrow="Where we usually start"
            title="Services this sector buys first."
          >
            <div className="grid gap-4 md:grid-cols-3">
              {detail.services.map((svcSlug, i) => {
                const svc = allServices.find((x) => x.slug === svcSlug);
                if (!svc) return null;
                return (
                  <Link
                    key={svcSlug}
                    to={`/services/${svcSlug}`}
                    className={`reveal reveal-up d${i + 1} group block border border-border p-7 transition-colors hover:bg-paper-2`}
                  >
                    <span className="mb-4 inline-flex font-mono text-[0.6875rem] tracking-[0.1em] text-slate-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mb-2.5 text-h4 text-foreground">{svc.name}</h3>
                    <p className="mb-4 text-small leading-relaxed text-slate">
                      {svc.shortDesc}
                    </p>
                    <span className="link-arrow text-meta">
                      Explore service <ArrowRight size={14} weight="bold" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </PageSection>
        </>
      )}

      {/* Related industries */}
      {industry && (
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        <h2 className="reveal mb-9 text-h2 text-foreground">Related industries</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item, i) => (
            <Link
              key={item.slug}
              to={`/industries/${item.slug}`}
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
                View industry <ArrowRight size={13} weight="bold" />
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

export default IndustryDetail;
