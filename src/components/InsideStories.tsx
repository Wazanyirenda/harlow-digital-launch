import { useState, useEffect, useCallback } from "react";
import { createElement } from "react";
import { Lightning, Lock, ChartBar, ArrowRight, CaretLeft, CaretRight } from "@phosphor-icons/react";

const stories = [
  {
    gradient: "from-[#06080f] via-[#0c1a3a] to-[#1a3060]",
    tag: "Digital Transformation",
    title: "Transforming how a Zambian university manages 12,000 students",
    desc: "We digitized admissions, records, and fee management — reducing administrative overhead by 60% in the first semester.",
    Icon: Lightning,
    iconColor: "text-amber-300",
  },
  {
    gradient: "from-[#080a06] via-[#0f2010] to-[#143520]",
    tag: "Cybersecurity",
    title: "Preventing a data breach before it happened",
    desc: "Our security audit identified 14 critical vulnerabilities in a financial firm's infrastructure before any damage occurred.",
    Icon: Lock,
    iconColor: "text-cyan",
  },
  {
    gradient: "from-[#06060f] via-[#12082a] to-[#2a1060]",
    tag: "AI & Automation",
    title: "Building an AI-powered reporting tool for a mining company",
    desc: "What took 3 days of manual work each month now runs automatically in under 4 minutes with a custom AI dashboard.",
    Icon: ChartBar,
    iconColor: "text-violet-300",
  },
];

const InsideStories = () => {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (idx: number) => {
      if (animating || idx === active) return;
      setAnimating(true);
      setTimeout(() => {
        setActive(idx);
        setAnimating(false);
      }, 320);
    },
    [active, animating]
  );

  const prev = () => goTo((active - 1 + stories.length) % stories.length);
  const next = () => goTo((active + 1) % stories.length);

  /* Auto-advance every 6 s */
  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % stories.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const s = stories[active];

  return (
    <section id="stories" className="px-6 md:px-[60px] py-20 border-b border-border">
      {/* Heading */}
      <h2 className="reveal font-head text-[clamp(20px,2.8vw,32px)] font-extrabold tracking-tight text-foreground mb-8">
        Recent client stories
      </h2>

      {/* Slider */}
      <div className="relative w-full overflow-hidden" style={{ height: "clamp(340px, 52vw, 580px)" }}>
        {/* Background */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${s.gradient} transition-opacity duration-500 ${animating ? "opacity-0" : "opacity-100"}`}
        >
          {/* Subtle icon watermark top-right */}
          <div className="absolute top-8 right-10 opacity-[0.06]">
            {createElement(s.Icon, { size: 280, weight: "duotone", className: s.iconColor })}
          </div>
          {/* Bottom gradient fade for card readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>

        {/* Content card — bottom-left */}
        <div
          className={`absolute bottom-8 left-6 md:left-10 max-w-[520px] transition-all duration-500 ${
            animating ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"
          }`}
          style={{ background: "rgba(4,8,20,0.82)", backdropFilter: "blur(12px)", padding: "clamp(20px,3vw,36px)" }}
        >
          <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-cyan mb-3">
            {s.tag}
          </span>
          <h3
            className="font-head font-extrabold text-foreground leading-[1.15] tracking-tight mb-4"
            style={{ fontSize: "clamp(18px,2.4vw,28px)" }}
          >
            {s.title}
          </h3>
          <p className="text-slate text-[14px] leading-relaxed mb-6">{s.desc}</p>
          <button
            type="button"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground border border-foreground/30 rounded-full px-5 py-2.5 hover:border-cyan hover:text-cyan transition-all group"
          >
            Read more
            <ArrowRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Controls — bottom-right */}
        <div className="absolute bottom-8 right-6 md:right-10 flex items-center gap-3">
          {/* Dots */}
          <div className="flex items-center gap-2 mr-1">
            {stories.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to story ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-5 h-2 bg-cyan"
                    : "w-2 h-2 bg-foreground/30 hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>

          {/* Prev */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous story"
            className="w-10 h-10 rounded-full border border-foreground/25 flex items-center justify-center text-foreground hover:border-cyan hover:text-cyan transition-colors"
          >
            <CaretLeft size={16} weight="bold" />
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={next}
            aria-label="Next story"
            className="w-10 h-10 rounded-full border border-foreground/25 flex items-center justify-center text-foreground hover:border-cyan hover:text-cyan transition-colors"
          >
            <CaretRight size={16} weight="bold" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default InsideStories;
