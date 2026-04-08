/** Shared UI primitives used across the CMS editor pages */
import type { ReactNode } from "react";

export const StatusBadge = ({ published }: { published: boolean }) => (
  <span
    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
      published
        ? "bg-emerald-500/12 text-emerald-400"
        : "bg-amber-500/12 text-amber-400"
    }`}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${published ? "bg-emerald-400" : "bg-amber-400"}`} />
    {published ? "Published" : "Draft"}
  </span>
);

export const FieldGroup = ({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
}) => (
  <div>
    <div className="mb-1.5">
      <label htmlFor={htmlFor} className="block text-[13px] font-medium text-foreground/80">
        {label}
      </label>
      {hint && <p className="text-[11px] text-slate/60 mt-0.5">{hint}</p>}
    </div>
    {children}
  </div>
);

export const inputCls =
  "w-full rounded-md border border-border bg-[hsl(220,45%,7%)] px-3 py-2 text-[13.5px] text-foreground placeholder:text-slate/40 focus:outline-none focus:border-cyan/40 focus:ring-1 focus:ring-cyan/20 transition-colors";

export const textareaCls = `${inputCls} resize-none leading-relaxed`;

export const PageHeader = ({
  back,
  backLabel,
  title,
}: {
  back: string;
  backLabel: string;
  title: string;
}) => (
  <div className="mb-8">
    <a
      href={back}
      className="inline-flex items-center gap-1.5 text-[12px] text-slate hover:text-foreground transition-colors mb-4"
    >
      ← {backLabel}
    </a>
    <h1 className="font-head text-[26px] font-bold text-foreground">{title}</h1>
  </div>
);

export const SectionCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`border border-border rounded-lg bg-white/[0.025] p-6 ${className}`}>
    {children}
  </div>
);
