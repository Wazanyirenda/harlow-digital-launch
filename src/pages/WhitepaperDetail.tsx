import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { getWhitepaperBySlug } from "@/lib/cms-api";
import { getSiteOrigin, ogImageUrl } from "@/lib/site-url";

const WhitepaperDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const siteOrigin = getSiteOrigin();
  const { data: paper, isLoading } = useQuery({
    queryKey: ["whitepaper", slug],
    queryFn: () => getWhitepaperBySlug(slug!),
    enabled: Boolean(slug),
  });

  if (!slug) return null;

  const canonical = `${siteOrigin}/whitepapers/${slug}`;
  const description = paper?.summary ?? paper?.body.slice(0, 155) ?? "Harlow Digital white paper";

  return (
    <div className="min-h-screen">
      {paper && (
        <Helmet>
          <title>{paper.title} — White Paper | Harlow Digital</title>
          <meta name="description" content={description} />
          <link rel="canonical" href={canonical} />
          <meta property="og:title" content={paper.title} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={ogImageUrl(paper.cover_image_url)} />
          <meta property="og:url" content={canonical} />
          <meta property="og:type" content="article" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:image" content={ogImageUrl(paper.cover_image_url)} />
          {paper.published_at && <meta property="article:published_time" content={paper.published_at} />}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Report",
              headline: paper.title,
              description,
              datePublished: paper.published_at,
              dateModified: paper.updated_at ?? paper.published_at,
              image: ogImageUrl(paper.cover_image_url),
              publisher: {
                "@type": "Organization",
                name: "Harlow Digital",
                url: siteOrigin,
              },
              mainEntityOfPage: canonical,
            })}
          </script>
        </Helmet>
      )}

      <SiteHeader />
      <article className="px-6 md:px-[60px] max-w-[840px] mx-auto py-16 md:py-24">
        <Link to="/whitepapers" className="text-cyan text-[13px] font-medium hover:underline mb-8 inline-block">
          ← Back to white papers
        </Link>

        {isLoading && <p className="text-slate">Loading...</p>}
        {!isLoading && !paper && (
          <div>
            <h1 className="font-head text-2xl font-bold text-foreground mb-4">White paper not found</h1>
            <Link to="/whitepapers" className="text-cyan hover:underline">
              Return to white papers
            </Link>
          </div>
        )}

        {paper && (
          <>
            {paper.cover_image_url && (
              <div className="aspect-[16/9] overflow-hidden mb-10 -mx-6 md:-mx-0 rounded-sm border border-border">
                <img src={paper.cover_image_url} alt={paper.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="flex flex-wrap gap-3 items-center mb-6">
              <span className="text-cyan text-[12px] font-medium tracking-wider uppercase">
                {paper.category ?? "White paper"}
              </span>
              {paper.published_at && (
                <span className="text-slate-2 text-[13px]">{format(new Date(paper.published_at), "MMMM d, yyyy")}</span>
              )}
            </div>
            <h1 className="font-head text-[clamp(28px,4vw,44px)] font-extrabold leading-tight text-foreground mb-6">
              {paper.title}
            </h1>
            {paper.summary && <p className="text-slate text-lg leading-relaxed mb-10 border-l-2 border-cyan/40 pl-4">{paper.summary}</p>}
            <div className="max-w-none">
              {paper.body.split("\n\n").map((para, i) => (
                <p key={i} className="text-slate text-[15px] leading-[1.8] mb-5">
                  {para}
                </p>
              ))}
            </div>
            {paper.pdf_url && (
              <a
                href={paper.pdf_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex mt-8 items-center gap-2 text-[13px] font-semibold text-foreground border border-foreground/30 rounded-full px-5 py-2.5 hover:border-cyan hover:text-cyan transition-all"
              >
                Download PDF
              </a>
            )}
          </>
        )}
      </article>
      <Footer />
    </div>
  );
};

export default WhitepaperDetail;
