import { Link } from "react-router-dom";
import { LinkedinLogo, XLogo, FacebookLogo } from "@phosphor-icons/react";

const footerCols: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/services/web-app-development" },
      { label: "Cybersecurity", href: "/services/cybersecurity" },
      { label: "Managed IT Services", href: "/services/managed-it-services" },
      { label: "AI & Data Analytics", href: "/services/ai-data-analytics" },
      { label: "Cloud & Infrastructure", href: "/services/cloud-infrastructure" },
      { label: "Enterprise Systems", href: "/services/enterprise-systems" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Education", href: "/industries/education" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Financial Services", href: "/industries/financial-services" },
      { label: "Government", href: "/industries/government-public-sector" },
      { label: "Mining", href: "/industries/mining-resources" },
      { label: "Retail & Commerce", href: "/industries/retail-commerce" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Partners", href: "/partners" },
      { label: "Insights", href: "/insights" },
      { label: "White papers", href: "/whitepapers" },
      { label: "Highlights", href: "/highlights" },
      { label: "News", href: "/news" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Book a call", href: "/contact" },
      { label: "Get a quote", href: "/contact" },
      { label: "wazama02@gmail.com", href: "mailto:wazama02@gmail.com" },
      { label: "Lusaka, Zambia", href: "/contact" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

/**
 * Add the real profile URL to show an icon. An entry with an empty href is
 * not rendered — three icons all pointing at "#" is worse than none, and it
 * reads as neglect on a security firm's site.
 *
 * Remember to mirror any URL added here into the Organization schema's
 * `sameAs` array in src/pages/Index.tsx, which search engines read.
 */
const socials: { Icon: typeof LinkedinLogo; label: string; href: string }[] = [
  { Icon: LinkedinLogo, label: "LinkedIn", href: "" },
  { Icon: XLogo, label: "X / Twitter", href: "" },
  { Icon: FacebookLogo, label: "Facebook", href: "" },
];

const liveSocials = socials.filter((s) => s.href.trim());

const Footer = () => (
  <footer className="shell pb-[var(--shell)] pt-3">
    <div className="block block-ink on-ink mx-auto max-w-[var(--container)] p-8 md:p-12 lg:p-14">
      <div className="mb-14 grid gap-10 sm:grid-cols-2 md:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-[20rem]">
          <Link to="/" className="mb-6 inline-block">
            <img
              src="/logo-white.png"
              alt="Harlow Digital"
              className="h-8 w-auto max-w-[180px] object-contain object-left"
              width={180}
              height={32}
            />
          </Link>
          <p className="mb-7 text-small leading-relaxed text-white/75">
            We build technology that helps organizations operate, compete, and
            grow in the digital economy.
          </p>

          {liveSocials.length > 0 && (
            <div className="flex gap-2.5">
              {liveSocials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="btn-circle"
                >
                  <Icon size={16} weight="regular" />
                </a>
              ))}
            </div>
          )}
        </div>

        {footerCols.slice(0, 3).map((col) => (
          <div key={col.title}>
            <h5 className="mb-5 text-h4 text-white">{col.title}</h5>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("http") || link.href.startsWith("mailto:") ? (
                    <a
                      href={link.href}
                      className="text-small text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-small text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="arch-rule mb-6" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-meta text-white/80">
          © {new Date().getFullYear()} Harlow Digital. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="mailto:wazama02@gmail.com"
            className="text-meta text-white/75 transition-colors hover:text-white"
          >
            wazama02@gmail.com
          </a>
          {[
            { label: "Privacy", to: "/privacy-policy" },
            { label: "Cookies", to: "/cookie-policy" },
            { label: "Accessibility", to: "/accessibility" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-meta text-white/80 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
