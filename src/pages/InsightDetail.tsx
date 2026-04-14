import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { getInsightBySlug } from "@/lib/cms-api";
import { getSiteOrigin, ogImageUrl } from "@/lib/site-url";

const normalizeBodyText = (input: string) =>
  input
    .replace(/\r\n/g, "\n")
    .replace(/''/g, "'")
    .trim();

const isHeadingBlock = (block: string) =>
  /^[A-Z][A-Za-z0-9\s&:,'"-]{4,90}$/.test(block) && !/[.!?]$/.test(block);

const renderBodyBlocks = (body: string) => {
  const blocks = normalizeBodyText(body)
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, i) => {
    if (isHeadingBlock(block)) {
      return (
        <h2 key={`h-${i}`} className="font-head text-[22px] md:text-[26px] font-bold text-foreground mt-10 mb-4">
          {block}
        </h2>
      );
    }

    const numbered = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .filter((l) => /^\d+\)\s+/.test(l));
    if (numbered.length >= 2) {
      return (
        <ol key={`ol-${i}`} className="list-decimal pl-6 mb-5 space-y-2 text-slate text-[15px] leading-[1.8]">
          {numbered.map((item, idx) => (
            <li key={`li-${idx}`}>{item.replace(/^\d+\)\s+/, "")}</li>
          ))}
        </ol>
      );
    }

    return (
      <p key={`p-${i}`} className="text-slate text-[15px] leading-[1.8] mb-5">
        {block}
      </p>
    );
  });
};

const InsightDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const siteOrigin = getSiteOrigin();
  const { data: post, isLoading } = useQuery({
    queryKey: ["insight", slug],
    queryFn: () => getInsightBySlug(slug!),
    enabled: Boolean(slug),
  });

  if (!slug) return null;
  const canonical = `${siteOrigin}/insights/${slug}`;
  const description = post?.excerpt ?? post?.body.slice(0, 155) ?? "Harlow Digital insight article";

  return (
    <div className="min-h-screen">
      {post && (
        <Helmet>
          <title>{post.title} — Harlow Digital</title>
          <meta name="description" content={description} />
          <link rel="canonical" href={canonical} />
          <meta property="og:title" content={post.title} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={ogImageUrl(post.cover_image_url)} />
          <meta property="og:url" content={canonical} />
          <meta name="twitter:image" content={ogImageUrl(post.cover_image_url)} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta property="og:type" content="article" />
          {post.published_at && (
            <meta property="article:published_time" content={post.published_at} />
          )}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description,
              datePublished: post.published_at,
              dateModified: post.updated_at ?? post.published_at,
              image: ogImageUrl(post.cover_image_url),
              author: { "@type": "Organization", name: "Harlow Digital" },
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

      <article className="px-6 md:px-[60px] max-w-[800px] mx-auto py-16 md:py-24">
        <Link
          to="/insights"
          className="text-cyan text-[13px] font-medium hover:underline mb-8 inline-block"
        >
          ← Back to insights
        </Link>

        {isLoading && <p className="text-slate">Loading…</p>}

        {!isLoading && !post && (
          <div>
            <h1 className="font-head text-2xl font-bold text-foreground mb-4">Article not found</h1>
            <Link to="/insights" className="text-cyan hover:underline">
              Return to insights
            </Link>
          </div>
        )}

        {post && (
          <>
            {post.cover_image_url && (
              <div className="aspect-[16/9] overflow-hidden mb-10 -mx-6 md:-mx-0">
                <img
                  src={post.cover_image_url}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <span className="text-cyan text-[12px] font-medium tracking-wider uppercase block mb-4">
              {post.category ?? "Insights"}
            </span>
            {post.published_at && (
              <p className="text-slate-2 text-[13px] mb-4">{format(new Date(post.published_at), "MMMM d, yyyy")}</p>
            )}
            <h1 className="font-head text-[clamp(28px,4vw,44px)] font-extrabold leading-tight text-foreground mb-6">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-slate text-lg leading-relaxed mb-10 border-l-2 border-cyan/40 pl-4">
                {post.excerpt.replace(/''/g, "'")}
              </p>
            )}
            <div className="max-w-none">
              {renderBodyBlocks(post.body)}
            </div>
          </>
        )}
      </article>

      <Footer />
    </div>
  );
};

export default InsightDetail;
