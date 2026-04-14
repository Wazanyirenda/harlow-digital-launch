import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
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
    <div className="min-h-screen">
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

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Insights</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Ideas that shape the future of business
          </h1>
          <p className="text-slate text-[18px] max-w-[560px] leading-relaxed">
            Explore our latest thought leadership, research, and expert perspectives on the issues driving digital change across regions.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        {isLoading && <p className="text-slate">Loading…</p>}
        {!isLoading && !cmsConfigured && (
          <div className="reveal bg-navy-2/40 border border-border rounded p-6 mb-6">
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
          <p className="text-slate text-[14px] mb-6">No insights published yet.</p>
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
                  <div className="w-full h-full bg-gradient-to-br from-navy-2 via-navy-3 to-blue/30 group-hover:scale-[1.04] transition-transform duration-500" />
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
              <p className="text-slate text-[14px] leading-relaxed mb-3 line-clamp-3">
                {t.excerpt ?? t.body.slice(0, 160)}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-cyan group-hover:gap-2.5 transition-all">
                Read more <ArrowRight size={13} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Insights;
