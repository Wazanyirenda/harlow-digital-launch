import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getHighlightBySlug } from "@/lib/cms-api";

const HighlightDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading } = useQuery({
    queryKey: ["highlight", slug],
    queryFn: () => getHighlightBySlug(slug!),
    enabled: Boolean(slug),
  });

  if (!slug) return null;

  return (
    <div className="min-h-screen">
      {post && (
        <Helmet>
          <title>{post.title} — Harlow Digital</title>
          <meta name="description" content={post.description ?? post.body.slice(0, 155)} />
          <meta property="og:title" content={post.title} />
          <meta property="og:description" content={post.description ?? post.body.slice(0, 155)} />
          <meta property="og:image" content={post.cover_image_url ?? "/logo-colored.png"} />
          <meta property="og:type" content="article" />
        </Helmet>
      )}

      <TopBar />
      <Navbar />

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
