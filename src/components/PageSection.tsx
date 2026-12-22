import type { ReactNode } from "react";

interface PageSectionProps {
  eyebrow?: string;
  title?: string;
  lead?: string;
  /** Renders the section on the dark ink block instead of white */
  tone?: "white" | "ink";
  /** Pulls the heading and body into two columns on wide screens */
  split?: boolean;
  children: ReactNode;
}

/**
 * The standard interior-page section: a rounded block on the cream ground,
 * with an optional eyebrow / title / lead stack above the content. Pulled out
 * because every sub-page was repeating the same twelve classes.
 */
const PageSection = ({
  eyebrow,
  title,
  lead,
  tone = "white",
  split = false,
  children,
}: PageSectionProps) => {
  const hasHeading = Boolean(eyebrow || title || lead);

  const heading = hasHeading && (
    <div className={`reveal ${split ? "" : "mb-10 max-w-[46rem]"}`}>
      {eyebrow && (
        <p
          className={`eyebrow mb-4 flex w-fit ${tone === "ink" ? "" : "text-sage-deep"}`}
        >
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className={`text-h2 ${tone === "ink" ? "text-white" : "text-foreground"}`}>
          {title}
        </h2>
      )}
      {lead && (
        <p
          className={`mt-4 text-lead leading-relaxed ${
            tone === "ink" ? "text-white/75" : "text-slate"
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );

  return (
    <section className="shell">
      <div
        className={`block mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-14 ${
          tone === "ink" ? "block-ink on-ink" : "block-white"
        }`}
      >
        {split && hasHeading ? (
          <div className="grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">{heading}</div>
            <div>{children}</div>
          </div>
        ) : (
          <>
            {heading}
            {children}
          </>
        )}
      </div>
    </section>
  );
};

export default PageSection;

/** Hairline key/value list used across the sub-pages */
export const SpecList = ({
  items,
  tone = "white",
}: {
  items: { k: string; v: string }[];
  tone?: "white" | "ink";
}) => (
  <dl>
    {items.map((i) => (
      <div
        key={i.k}
        className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t py-4 last:border-b ${
          tone === "ink" ? "border-white/15" : "border-border"
        }`}
      >
        <dt
          className={`font-mono text-small tracking-[0.04em] ${
            tone === "ink" ? "text-white/65" : "text-slate-2"
          }`}
        >
          {i.k}
        </dt>
        <dd
          className={`max-w-[34rem] text-left text-small sm:text-right ${
            tone === "ink" ? "text-white" : "text-foreground"
          }`}
        >
          {i.v}
        </dd>
      </div>
    ))}
  </dl>
);

/** Numbered step list, used for processes */
export const StepList = ({
  steps,
  tone = "white",
}: {
  steps: { title: string; body: string }[];
  tone?: "white" | "ink";
}) => (
  <ol className="grid gap-4 md:grid-cols-2">
    {steps.map((s, i) => (
      <li
        key={s.title}
        className={`reveal reveal-up d${(i % 4) + 1} block p-6 md:p-7 ${
          tone === "ink" ? "border border-white/15" : "border border-border"
        }`}
      >
        <span
          className={`mb-4 inline-flex font-mono text-[0.6875rem] tracking-[0.1em] ${
            tone === "ink" ? "text-white/60" : "text-slate-2"
          }`}
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <h3
          className={`mb-2 text-h4 ${tone === "ink" ? "text-white" : "text-foreground"}`}
        >
          {s.title}
        </h3>
        <p
          className={`text-small leading-relaxed ${
            tone === "ink" ? "text-white/75" : "text-slate"
          }`}
        >
          {s.body}
        </p>
      </li>
    ))}
  </ol>
);
