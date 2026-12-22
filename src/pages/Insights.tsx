import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSection, { SpecList } from "@/components/PageSection";
import CTABanner from "@/components/CTABanner";
import EmptyState from "@/components/EmptyState";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "@phosphor-icons/react";
import { isSupabaseConfigured, listInsightPosts } from "@/lib/cms-api";
import { getSiteOrigin } from "@/lib/site-url";

const Insights = () => {
  useScrollReveal();
  const siteOrigin = getSiteOrigin();
  const canonical = `${siteOrigin}/insights`;
  const cmsConfigured = isSupabaseConfigured();
  const { data: posts = [], isLoading, isError } = useQuery({
    queryKey: ["insights", "list"],
    queryFn: listInsightPosts,
  });

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Insights — Harlow Digital</title>
        <meta
          name="description"
          content="Expert perspectives from Harlow Digital on cybersecurity, digital transformation, cloud, operations, and enterprise technology."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Insights — Harlow Digital" />
        <meta
          property="og:description"
          content="Expert perspectives from Harlow Digital on cybersecurity, digital transformation, cloud, operations, and enterprise technology."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <SiteHeader />

      <PageHero
        eyebrow="Insights"
        title="Ideas that shape the future of business"
        description="Explore our latest thought leadership, research, and expert perspectives on the issues driving digital change across regions."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        {isLoading && <p className="text-slate">Loading…</p>}
        {!isLoading && !cmsConfigured && (
          <div className="reveal surface p-6 mb-6">
            <p className="text-foreground font-medium mb-1">CMS not connected</p>
            <p className="text-slate text-[14px]">
              Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to load insights from the database.
            </p>
          </div>
        )}
        {!isLoading && cmsConfigured && isError && (
          <p className="text-rose-300 text-[14px] mb-6">Unable to load insights from Supabase right now.</p>
        )}
        {!isLoading && cmsConfigured && !isError && posts.length === 0 && (
          <EmptyState title="Our first insights are on the way." body="We publish research and practical guidance on security, cloud and digital operations in growth markets. Nothing is live yet — in the meantime, our security practice is the best place to start." />
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((t, i) => (
            <Link
              key={t.id}
              to={`/insights/${t.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} group`}
            >
              <div className="h-[200px] rounded mb-5 overflow-hidden bg-navy-2">
                {t.cover_image_url ? (
                  <img
                    src={t.cover_image_url}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-navy-3 group-hover:scale-[1.04] transition-transform duration-500" />
                )}
              </div>
              <span className="text-cyan text-[12px] font-medium tracking-wider uppercase">
                {t.category ?? "Insights"}
              </span>
              <h3 className="font-head text-[20px] font-bold text-foreground mt-2 mb-2 group-hover:text-cyan transition-colors">
                {t.title}
              </h3>
              {t.published_at && (
                <p className="text-slate-2 text-[12px] mb-2">{format(new Date(t.published_at), "MMMM d, yyyy")}</p>
              )}
              <p className="text-small leading-relaxed text-slate-2 mb-3 line-clamp-3">
                {t.excerpt ?? t.body.slice(0, 160)}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-cyan group-hover:gap-2.5 transition-all">
                Read more <ArrowRight size={13} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
        </div>
      </section>

      <PageSection
        eyebrow="What we publish"
        title="Four areas we write about."
        lead="We publish when we have something specific to say — a technique worth documenting, a pattern we keep seeing, or a piece of guidance that does not exist yet for this region."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              t: "Threat landscape",
              b: "What is actually being used against organizations in Zambia and the wider region, rather than what is trending globally. Attack patterns, observed tooling, and what the defences cost.",
            },
            {
              t: "Practical guidance",
              b: "Step-by-step material our own engineers use: hardening baselines, detection rules, migration checklists. Written so your team can act on it without us.",
            },
            {
              t: "Regulation and compliance",
              b: "What the Data Protection Act, PCI DSS and sector directives mean in practice, and how to map controls you already run onto them.",
            },
            {
              t: "Field notes",
              b: "What we learned on engagements, written up with the client details removed. The failures are usually more instructive than the wins.",
            },
          ].map((x, i) => (
            <div key={x.t} className={`reveal reveal-up d${(i % 4) + 1} block border border-border p-6 md:p-7`}>
              <span className="mb-4 inline-flex font-mono text-[0.6875rem] tracking-[0.1em] text-slate-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2 text-h4 text-foreground">{x.t}</h3>
              <p className="text-small leading-relaxed text-slate">{x.b}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="How we write"
        title="No gated PDFs, no lead capture."
        tone="ink"
      >
        <SpecList
          tone="ink"
          items={[
            { k: "Access", v: "Free, ungated, no email required" },
            { k: "Authorship", v: "Written by the engineers who did the work" },
            { k: "Client details", v: "Always removed or published with consent" },
            { k: "Corrections", v: "Noted in place rather than quietly edited" },
            { k: "Reuse", v: "Quote it freely with attribution" },
          ]}
        />
      </PageSection>

      <CTABanner />

      <Footer />
    </div>
  );
};

export default Insights;
