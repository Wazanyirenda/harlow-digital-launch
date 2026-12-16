import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { services } from "@/data/services-data";

/**
 * Homepage services grid.
 *
 * Built from the static catalogue rather than the CMS, because the CMS-backed
 * sections disappear entirely when empty. Cybersecurity leads at double width
 * — it is the practice most clients arrive looking for, and an even six-up
 * grid gave no indication of that.
 */
const ServicesOverview = () => {
  const lead = services.find((s) => s.slug === "cybersecurity");
  const rest = services.filter((s) => s.slug !== "cybersecurity");

  return (
    <section id="services" className="slab-paper relative isolate section-y">
      <div className="container-site">
        {/* Asymmetric header: label left, statement right */}
        <div className="mb-14 grid gap-6 border-t border-foreground/15 pt-8 md:mb-20 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
          <p className="eyebrow reveal pt-1.5">What we do</p>
          <div className="reveal">
            <h2 className="mb-5 max-w-[22ch] font-display text-h1 text-foreground">
              Six practices, one delivery standard.
            </h2>
            <p className="max-w-[46ch] text-lead leading-relaxed text-slate">
              From the first architecture decision to the systems you run every
              day — we cover the full lifecycle, and we stay accountable for how
              it performs.
            </p>
          </div>
        </div>

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {lead && (
            <Link
              to={`/services/${lead.slug}`}
              className="reveal group block sm:col-span-2"
            >
              <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-md bg-navy-3 sm:aspect-[21/9]">
                <img
                  src={lead.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="mono absolute left-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 text-[0.625rem] uppercase tracking-[0.1em] text-brand">
                  Lead practice
                </span>
              </div>

              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="mb-2 font-display text-h2 text-foreground">
                    {lead.name}
                  </h3>
                  <p className="max-w-[52ch] text-base leading-relaxed text-slate-2">
                    {lead.shortDesc}
                  </p>
                </div>
                <ArrowUpRight
                  size={26}
                  weight="light"
                  className="mt-2 shrink-0 text-slate-2 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand"
                />
              </div>
            </Link>
          )}

          {rest.map((svc, i) => (
            <Link
              key={svc.slug}
              to={`/services/${svc.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} group block`}
            >
              <div className="mb-5 aspect-[4/3] overflow-hidden rounded-md bg-navy-3">
                <img
                  src={svc.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>

              <div className="flex items-baseline gap-3">
                <span className="mono text-[0.6875rem] text-slate-2">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <h3 className="font-head text-h4 font-medium text-foreground transition-colors group-hover:text-brand">
                  {svc.name}
                </h3>
              </div>
              <p className="mt-2 pl-8 text-small leading-relaxed text-slate-2">
                {svc.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
