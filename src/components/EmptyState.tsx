import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";

interface EmptyStateProps {
  title: string;
  body: string;
  children?: ReactNode;
}

/**
 * Shown when a CMS-backed listing has nothing in it yet. A bare "no posts"
 * line reads like a broken page; this keeps the visitor moving instead.
 */
const EmptyState = ({ title, body, children }: EmptyStateProps) => (
  <div className="reveal block border border-border px-8 py-16 text-center md:py-20">
    <p className="mx-auto mb-3 font-mono text-[0.6875rem] tracking-[0.1em] text-slate-2">
      NOTHING PUBLISHED YET
    </p>
    <h2 className="mx-auto mb-4 max-w-[22ch] text-h3 text-foreground">{title}</h2>
    <p className="mx-auto mb-8 max-w-[52ch] text-base leading-relaxed text-slate">
      {body}
    </p>
    {children ?? (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link to="/services/cybersecurity" className="btn btn-primary btn-sm">
          Explore our security practice
          <ArrowUpRight size={14} weight="bold" />
        </Link>
        <Link to="/contact" className="btn btn-outline btn-sm">
          Talk to an engineer
        </Link>
      </div>
    )}
  </div>
);

export default EmptyState;
