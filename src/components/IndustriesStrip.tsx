import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { industries } from "@/data/industries-data";

/**
 * Horizontal row of sector cards: photograph, title, one line of copy, and a
 * small circular affordance — the card shape used throughout the design.
 */
const IndustriesStrip = () => (
  <section id="industries" className="shell">
    <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
      <div className="mb-9 flex flex-wrap items-center justify-between gap-5">
        <div className="reveal flex flex-wrap items-center gap-3">
          <h2 className="text-h2 text-foreground">Sectors we work in</h2>
          <span className="label-sage">6 industries</span>
        </div>
        <Link to="/industries" className="reveal btn btn-outline btn-sm">
          View all sectors
          <ArrowUpRight size={14} weight="bold" />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {industries.slice(0, 5).map((ind, i) => (
          <Link
            key={ind.slug}
            to={`/industries/${ind.slug}`}
            className={`reveal reveal-up d${(i % 5) + 1} group block`}
          >
            <div className="thumb mb-4 aspect-[5/4]">
              <img src={ind.image} alt="" loading="lazy" />
            </div>

            <h3 className="mb-1.5 text-h4 text-foreground">{ind.name}</h3>
            <p className="mb-4 line-clamp-2 text-small leading-relaxed text-slate-2">
              {ind.shortDesc}
            </p>

            <div className="flex items-center gap-2.5">
              <span className="btn-circle h-8 w-8">
                <ArrowUpRight size={13} weight="bold" />
              </span>
              <span className="text-meta text-slate-2">Explore sector</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesStrip;
