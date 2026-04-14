import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CaretLeft, CaretRight } from "@phosphor-icons/react";
import { listClientStories } from "@/lib/cms-api";

const GRADIENTS: Record<string, string> = {
  navy: "from-[#06080f] via-[#0c1a3a] to-[#1a3060]",
  forest: "from-[#080a06] via-[#0f2010] to-[#143520]",
  violet: "from-[#06060f] via-[#12082a] to-[#2a1060]",
};

const InsideStories = () => {
  const { data: stories = [] } = useQuery({
    queryKey: ["client-stories", "home"],
    queryFn: listClientStories,
  });

  const [active, setActive] = useState(0);
  const [prevActive, setPrevActive] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [transitionReady, setTransitionReady] = useState(false);

  useEffect(() => {
    if (stories.length === 0) return;
    setActive((a) => (a >= stories.length ? 0 : a));
  }, [stories.length]);

  const goTo = useCallback(
    (idx: number, preferredDirection?: 1 | -1) => {
      if (stories.length === 0) return;
      const len = stories.length;
      const normalized = ((idx % len) + len) % len;
      if (isTransitioning || normalized === active) return;

      const fallbackDirection: 1 | -1 = normalized > active ? 1 : -1;
      setDirection(preferredDirection ?? fallbackDirection);
      setPrevActive(active);
      setActive(normalized);
      setIsTransitioning(true);
      setTransitionReady(false);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransitionReady(true));
      });

      window.setTimeout(() => {
        setIsTransitioning(false);
        setTransitionReady(false);
        setPrevActive(null);
      }, 700);
    },
    [active, isTransitioning, stories.length]
  );

  const prev = () => goTo(active - 1, -1);
  const next = () => goTo(active + 1, 1);

  useEffect(() => {
    if (stories.length <= 1) return;
    const id = setInterval(() => {
      goTo(active + 1, 1);
    }, 6000);
    return () => clearInterval(id);
  }, [active, goTo, stories.length]);

  if (stories.length === 0) return null;

  const s = stories[active];
  const previousStory = prevActive !== null ? stories[prevActive] : null;

  const readMore = s.read_more_path?.trim();
  const readMoreIsExternal = readMore?.startsWith("http");
  const ReadMoreBtn = readMore ? (
    readMoreIsExternal ? (
      <a
        href={readMore}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground border border-foreground/30 rounded-full px-5 py-2.5 hover:border-cyan hover:text-cyan transition-all group"
      >
        Read more
        <ArrowRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
      </a>
    ) : (
      <Link
        to={readMore}
        className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground border border-foreground/30 rounded-full px-5 py-2.5 hover:border-cyan hover:text-cyan transition-all group"
      >
        Read more
        <ArrowRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
      </Link>
    )
  ) : (
    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground/50 border border-foreground/15 rounded-full px-5 py-2.5 cursor-default">
      Read more
      <ArrowRight size={14} weight="bold" />
    </span>
  );

  return (
    <section id="stories" className="px-6 md:px-[60px] py-20 border-b border-border">
      <h2 className="reveal font-head text-[clamp(20px,2.8vw,32px)] font-extrabold tracking-tight text-foreground mb-8">
        Recent client stories
      </h2>

      <div className="relative w-full overflow-hidden" style={{ height: "clamp(340px, 52vw, 580px)" }}>
        {[previousStory, s].filter(Boolean).map((story, layerIdx, arr) => {
          const storyItem = story!;
          const gradient = GRADIENTS[storyItem.gradient_preset] ?? GRADIENTS.navy;
          const img = storyItem.image_url?.trim();
          const isOutgoing = arr.length === 2 && layerIdx === 0;

          return (
            <div
              key={`${storyItem.id}-${isOutgoing ? "out" : "in"}-${active}`}
              className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: !isTransitioning
                  ? "translateX(0)"
                  : isOutgoing
                    ? transitionReady
                      ? direction === 1
                        ? "translateX(-100%)"
                        : "translateX(100%)"
                      : "translateX(0)"
                    : transitionReady
                      ? "translateX(0)"
                      : direction === 1
                        ? "translateX(100%)"
                        : "translateX(-100%)",
              }}
            >
              {img ? (
                <>
                  <img
                    src={img}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30" />
                </>
              ) : (
                <>
                  <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </>
              )}
            </div>
          );
        })}

        <div
          className={`absolute bottom-8 left-6 md:left-10 max-w-[520px] transition-all duration-500 ${
            isTransitioning ? "opacity-95" : "opacity-100"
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
          <p className="text-slate text-[14px] leading-relaxed mb-6">{s.description}</p>
          {ReadMoreBtn}
        </div>

        <div className="absolute bottom-8 right-6 md:right-10 flex items-center gap-3">
          <div className="flex items-center gap-2 mr-1">
            {stories.map((story, i) => (
              <button
                key={story.id}
                type="button"
                onClick={() => goTo(i, i > active ? 1 : -1)}
                aria-label={`Go to story ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-5 h-2 bg-cyan"
                    : "w-2 h-2 bg-foreground/30 hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous story"
            className="w-10 h-10 rounded-full border border-foreground/25 flex items-center justify-center text-foreground hover:border-cyan hover:text-cyan transition-colors"
          >
            <CaretLeft size={16} weight="bold" />
          </button>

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
