import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { listHighlightPosts } from "@/lib/cms-api";

const Highlights = () => {
  const { data: posts = [] } = useQuery({
    queryKey: ["highlights", "home"],
    queryFn: listHighlightPosts,
  });

  if (posts.length === 0) return null;

  return (
    <section id="highlights" className="px-6 md:px-[60px] py-20 border-b border-border">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <h2 className="reveal font-head text-[clamp(22px,2.6vw,34px)] font-bold tracking-tight text-foreground">
          Highlights
        </h2>
        <Link
          to="/highlights"
          className="reveal text-[13px] font-semibold text-cyan hover:underline"
        >
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.slice(0, 3).map((card, i) => (
            <Link
              key={card.id}
              to={`/highlights/${card.slug}`}
              className={`reveal reveal-up ${i > 0 ? `d${i}` : ""} flex flex-col group`}
            >
              <div className="aspect-[4/3] overflow-hidden mb-5 bg-navy-2">
                {card.cover_image_url ? (
                  <img
                    src={card.cover_image_url}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-navy-2 via-navy-3 to-blue/25 flex items-center justify-center px-4">
                    <span className="text-center text-[13px] font-medium text-slate/50 line-clamp-3">{card.title}</span>
                  </div>
                )}
              </div>
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-cyan mb-2">
                {card.category}
              </span>
              <h3
                className="font-head font-bold text-foreground leading-snug tracking-tight mb-3 group-hover:text-cyan/90 transition-colors"
                style={{ fontSize: "clamp(16px, 1.4vw, 20px)" }}
              >
                {card.title}
              </h3>
              <p className="text-[13px] font-light text-slate leading-relaxed line-clamp-3">
                {card.description}
              </p>
              <span className="mt-3 text-[13px] font-semibold text-cyan">Read more →</span>
            </Link>
        ))}
      </div>
    </section>
  );
};

export default Highlights;
