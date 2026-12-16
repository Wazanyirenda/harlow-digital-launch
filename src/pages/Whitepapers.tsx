import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import EmptyState from "@/components/EmptyState";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { isSupabaseConfigured, listWhitepapers } from "@/lib/cms-api";
import { getSiteOrigin } from "@/lib/site-url";

const Whitepapers = () => {
  useScrollReveal();
  const siteOrigin = getSiteOrigin();
  const canonical = `${siteOrigin}/whitepapers`;
  const cmsConfigured = isSupabaseConfigured();
  const { data: papers = [], isLoading, isError } = useQuery({
    queryKey: ["whitepapers", "list"],
    queryFn: listWhitepapers,
  });

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>White Papers — Harlow Digital</title>
        <meta
          name="description"
          content="Download Harlow Digital white papers on cybersecurity, digital transformation, cloud operations, and enterprise technology strategy."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="White Papers — Harlow Digital" />
        <meta
          property="og:description"
          content="Download Harlow Digital white papers on cybersecurity, digital transformation, cloud operations, and enterprise technology strategy."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <SiteHeader />
      <PageHero
        eyebrow="White papers"
        title="Research and practical frameworks for technology leaders"
        description="Explore downloadable briefs and research insights for teams planning secure, scalable digital growth."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        {isLoading && <p className="text-slate">Loading...</p>}
        {!isLoading && !cmsConfigured && (
          <div className="reveal surface p-6 mb-6">
            <p className="text-foreground font-medium mb-1">CMS not connected</p>
            <p className="text-slate text-[14px]">Set Supabase env vars to load white papers from the CMS.</p>
          </div>
        )}
        {!isLoading && cmsConfigured && isError && (
          <p className="text-rose-300 text-[14px] mb-6">Unable to load white papers from Supabase right now.</p>
        )}
        {!isLoading && cmsConfigured && !isError && papers.length === 0 && (
          <EmptyState title="Our research library is being prepared." body="In-depth papers on security posture, cloud migration and digital operations will be published here." />
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {papers.map((paper, i) => (
            <Link
              key={paper.id}
              to={`/whitepapers/${paper.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} group surface surface-interactive p-5`}
            >
              <div className="h-[200px] rounded mb-5 overflow-hidden bg-navy-2">
                {paper.cover_image_url ? (
                  <img
                    src={paper.cover_image_url}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-navy-3 group-hover:scale-[1.03] transition-transform duration-500" />
                )}
              </div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-cyan text-[12px] font-medium tracking-wider uppercase">
                  {paper.category ?? "White paper"}
                </span>
                {paper.published_at && (
                  <span className="text-slate-2 text-[12px]">{format(new Date(paper.published_at), "MMM d, yyyy")}</span>
                )}
              </div>
              <h3 className="font-head text-[20px] font-bold text-foreground mb-2 group-hover:text-cyan transition-colors">
                {paper.title}
              </h3>
              <p className="text-small leading-relaxed text-slate-2 line-clamp-3">
                {paper.summary ?? paper.body.slice(0, 160)}
              </p>
            </Link>
          ))}
        </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Whitepapers;
