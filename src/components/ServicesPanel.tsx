import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { services } from "@/data/services-data";

/** How long each practice holds before the panel advances */
const DWELL_MS = 5000;

/**
 * The white panel that overlaps the hero: an index of practices on the left,
 * the selected one in the middle, and a standing CTA card on the right.
 *
 * The panel advances on its own so the section has some life, but never at
 * the user's expense: it pauses while the pointer or keyboard focus is inside
 * it, only runs while it is actually on screen, and stops for good once
 * someone picks a practice themselves. Scroll-linked switching was the other
 * option and was rejected — it competes with normal page scrolling, which is
 * especially bad on touch.
 */
const ServicesPanel = () => {
  const [index, setIndex] = useState(() =>
    Math.max(0, services.findIndex((s) => s.slug === "cybersecurity")),
  );
  const [taken, setTaken] = useState(false); // user took manual control
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const active = services[index] ?? services[0];

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  /* Only run the timer while the panel is actually visible */
  useEffect(() => {
    const node = panelRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setOnScreen(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const running = !taken && !paused && onScreen && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % services.length),
      DWELL_MS,
    );
    return () => window.clearTimeout(id);
  }, [running, index]);

  const pick = useCallback((i: number) => {
    setIndex(i);
    setTaken(true);
  }, []);

  return (
    <section className="shell relative z-10 -mt-14 md:-mt-20">
      <div
        ref={panelRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="block block-white mx-auto max-w-[var(--container)] p-7 md:p-10 lg:p-12"
      >
        <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)_21rem] lg:gap-12 xl:gap-16">
          {/* Index of practices */}
          <div className="reveal">
            <p className="eyebrow mb-5">Services</p>
            <ul className="dot-list space-y-2.5">
              {services.map((svc, i) => {
                const isActive = i === index;
                return (
                  <li key={svc.slug} data-active={isActive} className="relative">
                    <button
                      type="button"
                      onClick={() => pick(i)}
                      aria-current={isActive ? "true" : undefined}
                      className={`text-left text-small transition-colors ${
                        isActive
                          ? "font-medium text-foreground"
                          : "text-slate-2 hover:text-foreground"
                      }`}
                    >
                      {svc.name}
                    </button>

                    {/* Timer made visible, so the switch is never a surprise */}
                    {isActive && running && (
                      <span
                        aria-hidden
                        key={svc.slug}
                        className="feature-progress mt-1.5 block h-px w-full bg-foreground/35"
                        style={{ animationDuration: `${DWELL_MS}ms` }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* The selected practice — re-animates on every switch */}
          <div key={active.slug} className="feature-swap">
            <p className="eyebrow mb-4 text-sage-deep">Featured service</p>
            <h2 className="mb-4 max-w-[16ch] text-h2 text-foreground">
              {active.name}
            </h2>
            <p className="mb-7 max-w-[46ch] text-base leading-relaxed text-slate">
              {active.overview}
            </p>
            <Link to={`/services/${active.slug}`} className="btn btn-primary btn-sm">
              Explore service
              <ArrowUpRight size={14} weight="bold" />
            </Link>
          </div>

          {/* Standing CTA */}
          <div className="reveal d2 on-ink block block-ink relative flex flex-col justify-between overflow-hidden p-7 md:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full"
              style={{ background: "hsl(var(--sage) / 0.14)" }}
            />
            <div className="relative">
              <h3 className="mb-3 max-w-[12ch] text-h3 text-white">
                Let's secure your business together.
              </h3>
              <p className="text-small leading-relaxed text-white/75">
                A free 30-minute call with an engineer, not a salesperson. You
                leave with a clear read on your risks and what to do next.
              </p>
            </div>
            <Link to="/contact" className="btn btn-white btn-sm relative mt-8 self-start">
              Book your free call
              <ArrowUpRight size={14} weight="bold" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPanel;
