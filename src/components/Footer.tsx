const footerCols = [
  {
    title: "Services",
    links: ["Web Development", "Cybersecurity", "Digital Transformation", "AI & Automation", "Cloud & Infrastructure", "IT Consulting"],
  },
  {
    title: "Industries",
    links: ["Education", "Healthcare", "Finance", "Government", "Mining", "Retail & SMEs"],
  },
  {
    title: "Company",
    links: ["About us", "Our team", "Case studies", "Blog", "Careers"],
  },
  {
    title: "Contact",
    links: ["Book a call", "Get a quote", "hello@harlowdigital.com", "Lusaka, Zambia", "Privacy policy", "Terms of service"],
  },
];

const Footer = () => (
  <footer className="bg-navy-2 border-t border-border px-6 md:px-[60px] pt-[72px] pb-10">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-8 md:gap-12 mb-[60px]">
      <div>
        <a href="#" className="font-head text-xl font-extrabold text-foreground block mb-4">
          Harlow<span className="text-cyan">.</span>
        </a>
        <p className="text-[13px] font-light text-slate leading-[1.7] mb-6 max-w-[260px]">
          We build technology that helps organizations operate, compete, and grow in the digital economy.
        </p>
        <div className="flex gap-2.5">
          {["in", "𝕏", "fb"].map((s) => (
            <div
              key={s}
              className="w-[34px] h-[34px] border border-border rounded-sm flex items-center justify-center text-xs font-bold text-slate cursor-pointer hover:border-cyan hover:text-cyan transition-colors"
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      {footerCols.map((col) => (
        <div key={col.title}>
          <h5 className="font-head text-[11px] font-extrabold tracking-[0.1em] uppercase text-foreground mb-5">
            {col.title}
          </h5>
          <ul className="flex flex-col gap-2.5">
            {col.links.map((link) => (
              <li key={link}>
                <a href="#" className="text-[13px] text-slate hover:text-foreground transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="flex flex-wrap items-center justify-between pt-8 border-t border-border gap-4">
      <p className="text-xs text-slate-2">© 2025 Harlow Digital. All rights reserved.</p>
      <div className="flex gap-5">
        {["Privacy Policy", "Cookie Policy", "Accessibility"].map((l) => (
          <a key={l} href="#" className="text-xs text-slate-2 hover:text-slate transition-colors">
            {l}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
