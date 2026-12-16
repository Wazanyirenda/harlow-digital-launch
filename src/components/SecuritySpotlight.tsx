import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Check } from "@phosphor-icons/react";
import { services } from "@/data/services-data";

/**
 * Cybersecurity is the practice clients arrive looking for, so it gets a slab
 * of its own rather than an equal share of the services grid. Content is read
 * from the services catalogue so this never drifts from the detail page.
 */
const SecuritySpotlight = () => {
  const security = services.find((s) => s.slug === "cybersecurity");
  if (!security) return null;

  return (
    <section className="shell">
      <div className="block block-ink on-ink relative isolate mx-auto mt-3 max-w-[var(--container)]">
      {/* Photograph bleeds off the right edge of the slab */}
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
        <img
          src="https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, hsl(var(--brand)) 0%, hsl(var(--brand) / 0.82) 28%, hsl(var(--brand) / 0.35) 70%, hsl(var(--brand) / 0.15) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 p-8 md:p-12 lg:p-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
          <div className="reveal max-w-[40rem]">
            <p className="eyebrow mb-6">
              <ShieldCheck size={16} weight="duotone" />
              Our lead practice
            </p>

            <h2 className="mb-6 font-display text-h1 text-white">
              Security is no longer a project. It is the condition of operating.
            </h2>

            <p className="mb-8 text-lead leading-relaxed text-white/70">
              {security.overview}
            </p>

            <ul className="mb-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {security.capabilities.map((cap) => (
                <li key={cap} className="flex gap-2.5 text-small leading-relaxed text-white/80">
                  <Check size={16} weight="bold" className="mt-1 shrink-0 text-white/70" />
                  {cap}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link to="/services/cybersecurity" className="btn btn-sage">
                Explore cybersecurity
                <ArrowRight size={15} weight="bold" />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Request a security review
              </Link>
            </div>
          </div>

          {/* What the work changes, in the client's terms */}
          <div className="reveal reveal-right">
            <h3 className="mb-6 font-head text-small font-semibold uppercase tracking-[0.14em] text-white/80">
              What changes
            </h3>
            <ul>
              {security.outcomes.map((out) => (
                <li
                  key={out}
                  className="border-t border-white/15 py-5 text-small leading-relaxed text-white/80 last:border-b"
                >
                  {out}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default SecuritySpotlight;
