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
      { label: "hello@harlowdigital.com", href: "mailto:hello@harlowdigital.com" },
      { label: "Lusaka, Zambia", href: "/contact" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

const socials = [
  { Icon: LinkedinLogo, label: "LinkedIn" },
  { Icon: XLogo, label: "X / Twitter" },
  { Icon: FacebookLogo, label: "Facebook" },
];

const Footer = () => (
  <footer className="bg-navy-2 border-t border-border px-6 md:px-[60px] pt-16 pb-10">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-8 md:gap-10 mb-14">
      <div>
        <Link to="/" className="inline-block mb-4">
          <img
            src="/logo-transparent.png"
            alt="Harlow Digital"
            className="h-9 w-auto max-w-[200px] object-left object-contain"
            width={200}
            height={36}
          />
        </Link>
        <p className="text-[13px] font-light text-slate leading-[1.75] mb-6 max-w-[240px]">
          We build technology that helps organizations operate, compete, and grow in the digital economy.
        </p>
        <div className="flex gap-2">
          {socials.map(({ Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="w-[42px] h-[42px] border border-border rounded-sm flex items-center justify-center text-slate cursor-pointer hover:border-cyan hover:text-cyan transition-colors"
            >
              <Icon size={20} weight="regular" />
            </a>
          ))}
        </div>
      </div>

      {footerCols.map((col) => (
        <div key={col.title}>
          <h5 className="font-head text-[11px] font-extrabold tracking-[0.12em] uppercase text-foreground/80 mb-5">
            {col.title}
          </h5>
          <ul className="flex flex-col gap-2.5">
            {col.links.map((link) => (
              <li key={link.label}>
                {link.href.startsWith("http") || link.href.startsWith("mailto:") ? (
                  <a href={link.href} className="text-[13px] text-slate hover:text-foreground transition-colors">
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.href} className="text-[13px] text-slate hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="flex flex-wrap items-center justify-between pt-6 border-t border-border gap-4">
      <p className="text-[12px] text-slate-2">© 2026 Harlow Digital. All rights reserved.</p>
      <div className="flex gap-5">
        {[
          { label: "Privacy Policy", to: "/privacy-policy" },
          { label: "Cookie Policy", to: "/cookie-policy" },
          { label: "Accessibility", to: "/accessibility" },
        ].map((l) => (
          <Link key={l.to} to={l.to} className="text-[12px] text-slate-2 hover:text-slate transition-colors">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
