import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Optional "view all" affordance shown to the right on wide screens */
  linkTo?: string;
  linkLabel?: string;
  align?: "left" | "center";
}

/**
 * One heading treatment for every section on the site. Previously each
 * section rolled its own eyebrow / title / link markup with slightly
 * different sizes and spacing, which is the main reason the pages did not
 * feel like one design.
 */
const SectionHeading = ({
  eyebrow,
  title,
  description,
  linkTo,
  linkLabel = "View all",
  align = "left",
}: SectionHeadingProps) => {
  const centered = align === "center";

  return (
    <div
      className={`mb-12 flex flex-col gap-6 md:mb-14 ${
        centered
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={`reveal ${centered ? "max-w-[46rem]" : "max-w-[44rem]"}`}>
        <p className={`eyebrow mb-4 ${centered ? "justify-center" : ""}`}>{eyebrow}</p>
        <h2 className="font-display text-h2 text-foreground">{title}</h2>
        {description && (
          <p className="mt-4 text-lead leading-relaxed text-slate">
            {description}
          </p>
        )}
      </div>

      {linkTo && (
        <Link to={linkTo} className="reveal link-arrow shrink-0">
          {linkLabel}
          <ArrowRight size={15} weight="bold" />
        </Link>
      )}
    </div>
  );
};

export default SectionHeading;
