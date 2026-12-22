import type { ReactNode } from "react";
import { useHeadTags } from "@/hooks/useHeadTags";
import { absolutePublicUrl, getSiteOrigin } from "@/lib/site-url";

interface SeoProps {
  /** Page-specific part of the title; the brand suffix is appended */
  title: string;
  description: string;
  /** Path only, e.g. "/services/cybersecurity" */
  path: string;
  image?: string;
  /** Suppress indexing for thin or duplicate pages */
  noIndex?: boolean;
  type?: "website" | "article";
  /** Already-serialised JSON-LD */
  jsonLd?: string;
  children?: ReactNode;
}

/**
 * Per-page metadata.
 *
 * Twelve of the site's pages previously had none, so they all shared the one
 * title in index.html — competing in search and previewing identically when
 * shared. Copy leads with cybersecurity deliberately: that is the flagship
 * practice and what buyers actually search for.
 *
 * Writes through useHeadTags rather than react-helmet-async, which silently
 * does nothing in this app's production builds.
 */
const BRAND = "Harlow Digital";

const Seo = ({
  title,
  description,
  path,
  image,
  noIndex = false,
  type = "website",
  jsonLd,
}: SeoProps) => {
  const origin = getSiteOrigin();
  const canonical = `${origin}${path === "/" ? "/" : path.replace(/\/$/, "")}`;
  const fullTitle = `${title} | ${BRAND}`;
  const ogImage = image ?? absolutePublicUrl("/logo-black-preview.png");

  useHeadTags({
    title: fullTitle,
    description,
    canonical,
    robots: noIndex ? "noindex,follow" : undefined,
    jsonLd,
    meta: [
      { property: "og:site_name", content: BRAND },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:type", content: type },
      { property: "og:image", content: ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
  });

  return null;
};

export default Seo;
