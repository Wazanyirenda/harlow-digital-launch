import { Helmet } from "react-helmet-async";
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
  children?: React.ReactNode;
}

/**
 * Per-page metadata.
 *
 * Twelve of the site's pages previously had none, so every one of them shared
 * the single title in index.html — they competed with each other in search and
 * all previewed identically when shared.
 *
 * Copy here leads with cybersecurity deliberately: that is the flagship
 * practice, and "cybersecurity company Zambia" is what buyers type. The brand
 * name alone wins nothing, since nobody searches for a firm they do not know.
 */
const BRAND = "Harlow Digital";

const Seo = ({
  title,
  description,
  path,
  image,
  noIndex = false,
  type = "website",
  children,
}: SeoProps) => {
  const origin = getSiteOrigin();
  const canonical = `${origin}${path === "/" ? "/" : path.replace(/\/$/, "")}`;
  const fullTitle = `${title} | ${BRAND}`;
  const ogImage = image ?? absolutePublicUrl("/logo-black-preview.png");

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noIndex && <meta name="robots" content="noindex,follow" />}

      <meta property="og:site_name" content={BRAND} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {children}
    </Helmet>
  );
};

export default Seo;
