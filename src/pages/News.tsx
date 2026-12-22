import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSection, { SpecList } from "@/components/PageSection";
import CTABanner from "@/components/CTABanner";
import EmptyState from "@/components/EmptyState";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { isSupabaseConfigured, listNewsPosts } from "@/lib/cms-api";
import { format } from "date-fns";
import { getSiteOrigin } from "@/lib/site-url";

const News = () => {
  useScrollReveal();
  const siteOrigin = getSiteOrigin();
  const canonical = `${siteOrigin}/news`;
  const cmsConfigured = isSupabaseConfigured();
  const { data: items = [], isLoading, isError } = useQuery({
    queryKey: ["news"],
    queryFn: () => listNewsPosts(),
  });

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>News — Harlow Digital</title>
        <meta
          name="description"
          content="Announcements, updates, and company news from Harlow Digital across services, delivery, and partnerships."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="News — Harlow Digital" />
        <meta
          property="og:description"
          content="Announcements, updates, and company news from Harlow Digital across services, delivery, and partnerships."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
      </Helmet>
      <SiteHeader />

      <PageHero
        eyebrow="News"
        title="Latest from Harlow Digital"
        description="Announcements, case studies, and updates from across our organization."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        {isLoading && <p className="text-slate">Loading…</p>}
        {!isLoading && !cmsConfigured && (
          <div className="reveal surface p-6">
            <p className="text-foreground font-medium mb-1">CMS not connected</p>
            <p className="text-slate text-[14px]">
              Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to load news on this page.
            </p>
          </div>
        )}
        {!isLoading && cmsConfigured && isError && (
          <p className="text-rose-300 text-[14px]">Unable to load news from Supabase right now.</p>
        )}
        {!isLoading && cmsConfigured && !isError && items.length === 0 && (
          <EmptyState title="No announcements just yet." body="Company news, client work and press releases will appear here. Until then, you are welcome to reach out directly." />
        )}
        <div className="space-y-0">
          {items.map((item, i) => (
            <Link
              key={item.id}
              to={`/news/${item.slug}`}
              className={`reveal d${(i % 3) + 1} group block border-t border-border py-8 hover:bg-navy-2 transition-colors px-4 -mx-4`}
            >
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                {item.cover_image_url && (
                  <div className="shrink-0 w-full sm:w-[200px] md:w-[260px] aspect-[16/10] overflow-hidden rounded-sm border border-border bg-navy-2">
                    <img
                      src={item.cover_image_url}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-4 mb-2">
                    <span className="text-cyan text-[12px] font-medium tracking-wider uppercase">
                      {item.category ?? "News"}
                    </span>
                    {item.published_at && (
                      <span className="text-slate-2 text-[12px]">
                        {format(new Date(item.published_at), "MMMM yyyy")}
                      </span>
                    )}
                  </div>
                  <h3 className="font-head text-[22px] font-bold text-foreground mb-2 group-hover:text-cyan transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate text-[15px] max-w-[700px]">
                    {item.excerpt ?? `${item.body.slice(0, 180).trim()}…`}
                  </p>
                  <span className="link-arrow mt-5 text-meta">Read full article →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>

      <PageSection
        eyebrow="For media"
        title="Press enquiries and company facts."
        lead="We respond to journalists within one business day. For anything time-sensitive, say so in the subject line and we will treat it accordingly."
        split
      >
        <SpecList
          items={[
            { k: "Press contact", v: "hello@harlowdigital.com" },
            { k: "Legal name", v: "Harlow Digital" },
            { k: "Founded", v: "2021" },
            { k: "Headquarters", v: "Lusaka, Zambia" },
            { k: "Markets", v: "Zambia, Sub-Saharan Africa, UAE" },
            { k: "Practice areas", v: "Cybersecurity, cloud, platforms, enterprise systems" },
            { k: "Brand assets", v: "Logo and usage guidance on request" },
          ]}
        />
      </PageSection>

      <PageSection
        eyebrow="Commentary"
        title="We will talk about security. We will not talk about clients."
        tone="ink"
      >
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="mb-5 text-h4 text-white">Happy to comment on</h3>
            <SpecList
              tone="ink"
              items={[
                { k: "Threat trends", v: "What we observe in the region" },
                { k: "Regulation", v: "Data protection and sector rules in practice" },
                { k: "Incidents", v: "General analysis of public breaches" },
                { k: "Skills", v: "The security talent pipeline in Zambia" },
              ]}
            />
          </div>
          <div>
            <h3 className="mb-5 text-h4 text-white">We will not comment on</h3>
            <SpecList
              tone="ink"
              items={[
                { k: "Client names", v: "Not confirmed or denied, ever" },
                { k: "Live incidents", v: "Not while a response is running" },
                { k: "Specific findings", v: "Not without written client consent" },
                { k: "Other firms", v: "We do not comment on competitors' work" },
              ]}
            />
          </div>
        </div>
      </PageSection>

      <CTABanner />

      <Footer />
    </div>
  );
};

export default News;
