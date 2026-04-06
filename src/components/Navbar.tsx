import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronRight, ArrowRight, Menu, X } from "lucide-react";

interface MegaMenuData {
  label: string;
  href: string;
  description: string;
  links: { label: string; href: string }[];
  featured?: { title: string; subtitle: string };
}

const megaMenus: MegaMenuData[] = [
  {
    label: "Insights",
    href: "/insights",
    description:
      "Explore our latest thought leadership, ideas, and insights on the issues that are shaping the future of business and technology.",
    links: [
      { label: "Hot topics", href: "/insights" },
      { label: "Conversations for tomorrow", href: "/insights" },
      { label: "Digital transformation", href: "/insights" },
      { label: "Our research library", href: "/insights" },
      { label: "Expert perspectives", href: "/insights" },
    ],
    featured: {
      title: "Harlow Research",
      subtitle: "Leading digital research in Sub-Saharan Africa",
    },
  },
  {
    label: "Industries",
    href: "/industries",
    description:
      "We serve clients across every major industry — delivering solutions tailored to the unique challenges of each sector.",
    links: [
      { label: "Financial services", href: "/industries" },
      { label: "Mining & resources", href: "/industries" },
      { label: "Healthcare", href: "/industries" },
      { label: "Education", href: "/industries" },
      { label: "Government & public sector", href: "/industries" },
    ],
    featured: {
      title: "Industry Focus",
      subtitle: "How we help sectors digitally transform",
    },
  },
  {
    label: "Services",
    href: "/services",
    description:
      "From strategy to execution — our services cover every stage of the digital lifecycle.",
    links: [
      { label: "Web & app development", href: "/services" },
      { label: "Cybersecurity", href: "/services" },
      { label: "Managed IT services", href: "/services" },
      { label: "Cloud & infrastructure", href: "/services" },
      { label: "AI & data analytics", href: "/services" },
    ],
    featured: {
      title: "Full-Stack Services",
      subtitle: "End-to-end digital delivery for enterprises",
    },
  },
  {
    label: "About us",
    href: "/about",
    description:
      "Learn about our mission, our team, and our commitment to building technology that makes a real difference.",
    links: [
      { label: "Our story", href: "/about" },
      { label: "Leadership", href: "/about" },
      { label: "Careers", href: "/about" },
      { label: "Partners", href: "/about" },
      { label: "Corporate responsibility", href: "/about" },
    ],
  },
  {
    label: "News",
    href: "/news",
    description:
      "Stay up to date with Harlow Digital — announcements, press, events and more.",
    links: [
      { label: "Latest news", href: "/news" },
      { label: "Press releases", href: "/news" },
      { label: "Events", href: "/news" },
      { label: "Media resources", href: "/news" },
    ],
  },
];

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const handler = () => {
      if (navRef.current) {
        navRef.current.style.borderBottomColor =
          window.scrollY > 80
            ? "rgba(255,255,255,0.12)"
            : "rgba(255,255,255,0.08)";
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleMouseEnter = (label: string) => {
    clearTimeout(timeoutRef.current);
    setActiveMenu(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 150);
  };

  const activeData = megaMenus.find((m) => m.label === activeMenu);

  return (
    <>
      <nav
        ref={navRef}
        className="sticky top-0 z-50 h-[72px] px-6 md:px-[60px] flex items-center justify-between border-b border-border"
        style={{
          background: "rgba(6,13,26,0.92)",
          backdropFilter: "blur(20px)",
        }}
      >
        <Link
          to="/"
          className="font-head text-[22px] font-extrabold tracking-tight text-foreground"
        >
          Harlow<span className="text-cyan">.</span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex gap-10 list-none">
          {megaMenus.map((menu) => (
            <li
              key={menu.label}
              onMouseEnter={() => handleMouseEnter(menu.label)}
              onMouseLeave={handleMouseLeave}
              className="relative"
            >
              <Link
                to={menu.href}
                className={`text-[15px] transition-colors relative py-6 ${
                  activeMenu === menu.label
                    ? "text-foreground"
                    : "text-slate hover:text-foreground"
                }`}
              >
                {menu.label}
                <span
                  className={`absolute bottom-[22px] left-0 right-0 h-[2px] bg-cyan transition-transform duration-300 origin-left ${
                    activeMenu === menu.label ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex gap-4 items-center">
          <span className="hidden md:flex items-center gap-1 text-[13px] text-slate cursor-pointer hover:text-foreground transition-colors">
            Search <Search size={14} />
          </span>
          <Link
            to="/contact"
            className="text-[13px] font-medium text-foreground bg-blue px-[22px] py-[9px] rounded-sm border-none cursor-pointer hover:bg-blue-2 transition-colors"
          >
            Contact us
          </Link>
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mega menu dropdown */}
      {activeData && (
        <div
          className="hidden md:block fixed top-[72px] left-0 right-0 z-40 border-b border-border"
          style={{
            background: "rgba(6,13,26,0.97)",
            backdropFilter: "blur(24px)",
          }}
          onMouseEnter={() => handleMouseEnter(activeData.label)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="max-w-[1400px] mx-auto px-[60px] py-12 flex gap-16">
            {/* Description column */}
            <div className="w-[260px] shrink-0">
              <h3 className="font-head text-[28px] font-bold text-foreground mb-4">
                {activeData.label}
              </h3>
              <p className="text-[14px] text-slate leading-relaxed mb-8">
                {activeData.description}
              </p>
              <Link
                to={activeData.href}
                onClick={() => setActiveMenu(null)}
                className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground bg-transparent border border-foreground/20 rounded-full px-6 py-3 hover:border-foreground/50 hover:gap-3 transition-all"
              >
                Learn more <ArrowRight size={16} />
              </Link>
            </div>

            {/* Links column */}
            <div className="flex-1 pt-2">
              <ul className="space-y-1">
                {activeData.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => setActiveMenu(null)}
                      className="flex items-center gap-2 text-[16px] text-slate hover:text-foreground transition-colors py-2 group"
                    >
                      {link.label}
                      <ChevronRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Featured card */}
            {activeData.featured && (
              <div className="w-[280px] shrink-0">
                <div className="rounded overflow-hidden">
                  <div className="h-[160px] bg-gradient-to-br from-blue to-cyan/30 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-foreground/30" />
                  </div>
                  <div className="bg-navy-2 p-5 text-center">
                    <h4 className="font-head text-[16px] font-bold text-foreground mb-1">
                      {activeData.featured.title}
                    </h4>
                    <p className="text-[13px] text-slate">
                      {activeData.featured.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 top-[72px] z-40 overflow-y-auto"
          style={{ background: "rgba(6,13,26,0.98)" }}
        >
          <div className="px-6 py-8 space-y-6">
            {megaMenus.map((menu) => (
              <div key={menu.label} className="border-b border-border pb-4">
                <Link
                  to={menu.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-head text-[20px] font-bold text-foreground block mb-2"
                >
                  {menu.label}
                </Link>
                <ul className="space-y-1 pl-2">
                  {menu.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-[14px] text-slate hover:text-foreground transition-colors block py-1"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block text-center text-[14px] font-medium text-foreground bg-blue px-6 py-3 rounded-sm"
            >
              Contact us
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
