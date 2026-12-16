import { Compass, PenNib, RocketLaunch, ArrowsClockwise } from "@phosphor-icons/react";

const steps = [
  {
    n: "01",
    title: "Understand",
    body: "We start with your business constraints, not a technology shortlist. Current systems, real risks, and what success has to look like.",
    Icon: Compass,
  },
  {
    n: "02",
    title: "Design",
    body: "Architecture, security and delivery plan agreed up front — with the trade-offs written down so decisions are yours to make.",
    Icon: PenNib,
  },
  {
    n: "03",
    title: "Build & ship",
    body: "Short delivery cycles against a working system. You see progress in the product, not in a status deck.",
    Icon: RocketLaunch,
  },
  {
    n: "04",
    title: "Run & transfer",
    body: "We support what we build, then hand over the knowledge so your team keeps the advantage long after launch.",
    Icon: ArrowsClockwise,
  },
];

/**
 * How an engagement actually runs. A consultancy site without a visible
 * method reads as a brochure; this is the section that makes it credible.
 */
const Approach = () => (
  <section className="shell">
      <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-8 md:p-12 lg:p-14">
    <div className="relative z-10">
      <div className="grid gap-12 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-20">
        <div className="reveal reveal-left lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow mb-4">How we work</p>
          <h2 className="mb-5 font-display text-h2 text-foreground">
            A method you can hold us to
          </h2>
          <p className="text-lead leading-relaxed text-slate">
            Every engagement runs the same four stages. No surprises on scope,
            no hidden hand-offs, and a named engineer accountable throughout.
          </p>
        </div>

        <ol className="relative">
          {steps.map((step, i) => (
            <li
              key={step.n}
              className={`reveal reveal-up d${i + 1} flex gap-5 border-t border-border py-7 md:gap-7`}
            >
              <div className="flex flex-col items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-white text-brand">
                  <step.Icon size={21} weight="duotone" />
                </span>
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex items-baseline gap-3">
                  <span className="font-head text-meta font-semibold tracking-[0.14em] text-slate-2">
                    {step.n}
                  </span>
                  <h3 className="font-head text-h4 font-semibold text-foreground">
                    {step.title}
                  </h3>
                </div>
                <p className="text-small leading-relaxed text-slate-2">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </div>
  </section>
);

export default Approach;
