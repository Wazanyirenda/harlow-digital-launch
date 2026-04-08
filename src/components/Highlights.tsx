import { createElement } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Globe, ShieldCheck, Robot } from "@phosphor-icons/react";
import { listHighlightPosts } from "@/lib/cms-api";

const gradients = [
  { gradient: "from-navy-3 to-blue", Icon: Globe, iconColor: "text-cyan" },
  { gradient: "from-[#1a0a2e] to-[#4a1b6d]", Icon: ShieldCheck, iconColor: "text-violet-300" },
  { gradient: "from-[#0a2010] to-[#1a6d3a]", Icon: Robot, iconColor: "text-emerald-300" },
];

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
        {posts.slice(0, 3).map((card, i) => {
          const g = gradients[i % gradients.length];
          return (
            <Link
              key={card.id}
              to={`/highlights/${card.slug}`}
              className={`reveal reveal-up ${i > 0 ? `d${i}` : ""} flex flex-col group`}
            >
              <div className="aspect-[4/3] overflow-hidden mb-5">
                <div
                  className={`bg-gradient-to-br ${g.gradient} w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.03]`}
                >
                  {createElement(g.Icon, {
                    size: 56,
                    weight: "duotone",
                    className: `${g.iconColor} opacity-75`,
                  })}
                </div>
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
          );
        })}
      </div>
    </section>
  );
};

export default Highlights;
