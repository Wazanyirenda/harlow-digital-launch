import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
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
    <div className="min-h-screen">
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

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">News</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Latest from Harlow Digital
          </h1>
          <p className="text-slate text-[18px] max-w-[560px] leading-relaxed">
            Announcements, case studies, and updates from across our organization.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        {isLoading && <p className="text-slate">Loading…</p>}
        {!isLoading && !cmsConfigured && (
          <div className="reveal bg-navy-2/40 border border-border rounded p-6">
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
          <p className="text-slate text-[14px]">No news posts published yet.</p>
        )}
        <div className="space-y-0">
          {items.map((item, i) => (
            <Link
              key={item.id}
              to={`/news/${item.slug}`}
              className={`reveal d${(i % 3) + 1} group block border-t border-border py-8 hover:bg-navy-2/50 transition-colors px-4 -mx-4`}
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
                  <span className="inline-block mt-3 text-cyan text-[13px] font-semibold">Read full article →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default News;
