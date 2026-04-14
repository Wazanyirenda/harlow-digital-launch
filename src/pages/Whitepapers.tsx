import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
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
      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">White papers</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[760px] mb-6">
            Research and practical frameworks for technology leaders
          </h1>
          <p className="text-slate text-[18px] max-w-[620px] leading-relaxed">
            Explore downloadable briefs and research insights for teams planning secure, scalable digital growth.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        {isLoading && <p className="text-slate">Loading...</p>}
        {!isLoading && !cmsConfigured && (
          <div className="reveal bg-navy-2/40 border border-border rounded p-6 mb-6">
            <p className="text-foreground font-medium mb-1">CMS not connected</p>
            <p className="text-slate text-[14px]">Set Supabase env vars to load white papers from the CMS.</p>
          </div>
        )}
        {!isLoading && cmsConfigured && isError && (
          <p className="text-rose-300 text-[14px] mb-6">Unable to load white papers from Supabase right now.</p>
        )}
        {!isLoading && cmsConfigured && !isError && papers.length === 0 && (
          <p className="text-slate text-[14px] mb-6">No white papers published yet.</p>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {papers.map((paper, i) => (
            <Link
              key={paper.id}
              to={`/whitepapers/${paper.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} group border border-border rounded-lg p-5 bg-navy-2/40 hover:bg-navy-2/70 transition-colors`}
            >
              <div className="h-[200px] rounded mb-5 overflow-hidden bg-navy-2">
                {paper.cover_image_url ? (
                  <img
                    src={paper.cover_image_url}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-navy-2 via-navy-3 to-cyan/30 group-hover:scale-[1.03] transition-transform duration-500" />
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
              <p className="text-slate text-[14px] leading-relaxed line-clamp-3">
                {paper.summary ?? paper.body.slice(0, 160)}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Whitepapers;
