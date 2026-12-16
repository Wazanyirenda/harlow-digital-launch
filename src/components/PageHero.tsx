import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  /** Extra copy or controls rendered under the description */
  children?: ReactNode;
}

/**
 * Shared hero for every interior page: a tinted band, the eyebrow/title/lead
 * stack, and a hairline closing the band off. No gradients or decorative
 * glow — the weight comes from the type and the whitespace.
 */
const PageHero = ({ eyebrow, title, description, children }: PageHeroProps) => (
  <section className="shell pt-3">
    <div className="block block-white relative isolate mx-auto max-w-[var(--container)]">
    {/* The arch, sitting in the empty right-hand space */}
    <div className="relative z-10 px-8 pb-14 pt-16 md:px-12 md:pb-20 md:pt-24 lg:px-14">
      <div className="reveal max-w-[52rem]">
        <p className="eyebrow mb-5">{eyebrow}</p>

        <h1 className="mb-6 font-display text-h1 text-foreground">
          {title}
        </h1>

        {description && (
          <p className="max-w-[44rem] text-lead leading-relaxed text-slate">
            {description}
          </p>
        )}

        {children}
      </div>
    </div>
    </div>
  </section>
);

export default PageHero;
