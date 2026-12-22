import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { useArticleSeo } from "@/components/Seo";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { getHighlightBySlug } from "@/lib/cms-api";
import { ogImageUrl } from "@/lib/site-url";

const HighlightDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading } = useQuery({
    queryKey: ["highlight", slug],
    queryFn: () => getHighlightBySlug(slug!),
    enabled: Boolean(slug),
  });

  useArticleSeo({
    title: post?.title,
    description: post?.description ?? post?.body?.slice(0, 155),
    path: `/highlights/${slug}`,
    image: post?.cover_image_url,
    publishedAt: post?.created_at,
    updatedAt: post?.updated_at,
    article: true,
  });

  if (!slug) return null;

  return (
    <div className="min-h-screen">

      <SiteHeader />

      <article className="px-6 md:px-[60px] max-w-[800px] mx-auto py-16 md:py-24">
        <Link
          to="/highlights"
          className="text-cyan text-[13px] font-medium hover:underline mb-8 inline-block"
        >
          ← Back to highlights
        </Link>

        {isLoading && <p className="text-slate">Loading…</p>}

        {!isLoading && !post && (
          <div>
            <h1 className="font-head text-2xl font-bold text-foreground mb-4">Story not found</h1>
            <Link to="/highlights" className="text-cyan hover:underline">Return to highlights</Link>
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
              {post.category ?? "Highlight"}
            </span>
            <h1 className="font-head text-[clamp(28px,4vw,44px)] font-extrabold leading-tight text-foreground mb-6">
              {post.title}
            </h1>
            {post.description && (
              <p className="text-slate text-lg leading-relaxed mb-10 border-l-2 border-cyan/40 pl-4">
                {post.description}
              </p>
            )}
            <div className="max-w-none">
              {post.body.split("\n\n").map((para, i) => (
                <p key={i} className="text-slate text-[15px] leading-[1.8] mb-5">
                  {para}
                </p>
              ))}
            </div>
          </>
        )}
      </article>

      <Footer />
    </div>
  );
};

export default HighlightDetail;
