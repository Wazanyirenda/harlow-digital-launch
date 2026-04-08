import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getNewsBySlug } from "@/lib/cms-api";
import { format } from "date-fns";

const NewsDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading } = useQuery({
    queryKey: ["news", slug],
    queryFn: () => getNewsBySlug(slug!),
    enabled: Boolean(slug),
  });

  if (!slug) return null;

  return (
    <div className="min-h-screen">
      {post && (
        <Helmet>
          <title>{post.title} — Harlow Digital</title>
          <meta name="description" content={post.excerpt ?? post.body.slice(0, 155)} />
          <meta property="og:title" content={post.title} />
          <meta property="og:description" content={post.excerpt ?? post.body.slice(0, 155)} />
          <meta property="og:image" content={post.cover_image_url ?? "/logo-colored.png"} />
          <meta property="og:type" content="article" />
          {post.published_at && (
            <meta property="article:published_time" content={post.published_at} />
          )}
        </Helmet>
      )}

      <TopBar />
      <Navbar />

      <article className="px-6 md:px-[60px] max-w-[800px] mx-auto py-16 md:py-24">
        <Link
          to="/news"
          className="text-cyan text-[13px] font-medium hover:underline mb-8 inline-block"
        >
          ← Back to news
        </Link>

        {isLoading && <p className="text-slate">Loading…</p>}

        {!isLoading && !post && (
          <div>
            <h1 className="font-head text-2xl font-bold text-foreground mb-4">Article not found</h1>
            <Link to="/news" className="text-cyan hover:underline">Return to news</Link>
          </div>
        )}

        {post && (
          <>
            <div className="flex flex-wrap gap-3 items-center mb-6">
              <span className="text-cyan text-[12px] font-medium tracking-wider uppercase">
                {post.category ?? "News"}
              </span>
              {post.published_at && (
                <span className="text-slate-2 text-[13px]">
                  {format(new Date(post.published_at), "MMMM d, yyyy")}
                </span>
              )}
            </div>
            <h1 className="font-head text-[clamp(28px,4vw,44px)] font-extrabold leading-tight text-foreground mb-6">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-slate text-lg leading-relaxed mb-10 border-l-2 border-cyan/40 pl-4">
                {post.excerpt}
              </p>
            )}
            <div className="prose prose-invert prose-slate max-w-none">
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

export default NewsDetail;
