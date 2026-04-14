import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { MagnifyingGlass, CaretRight, ArrowRight, CaretDown, X } from "@phosphor-icons/react";

interface MegaMenuData {
  label: string;
  href: string;
  description: string;
  links: { label: string; href: string }[];
  featured?: { title: string; subtitle: string; image?: string };
}

const megaMenus: MegaMenuData[] = [
  {
    label: "Insights",
    href: "/insights",
    description:
      "Explore our latest thought leadership, ideas, and insights on the issues shaping the future of business and technology.",
    links: [
      { label: "Hot topics", href: "/insights" },
      { label: "Conversations for tomorrow", href: "/insights" },
      { label: "Digital transformation", href: "/insights" },
      { label: "Our research library", href: "/whitepapers" },
      { label: "Expert perspectives", href: "/insights" },
    ],
    featured: {
      title: "Harlow Research",
      subtitle: "Practical digital research for growth markets",
      image:
        "https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
  },
  {
    label: "Industries",
    href: "/industries",
    description:
      "We serve clients across every major industry — delivering solutions tailored to the unique challenges of each sector.",
    links: [
      { label: "Financial services", href: "/industries/financial-services" },
      { label: "Mining & resources", href: "/industries/mining-resources" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "Government & public sector", href: "/industries/government-public-sector" },
    ],
    featured: {
      title: "Industry Focus",
      subtitle: "How we help sectors digitally transform",
      image:
        "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
  },
  {
    label: "Services",
    href: "/services",
    description:
      "From strategy to execution — our services cover every stage of the digital lifecycle.",
    links: [
      { label: "Web & app development", href: "/services/web-app-development" },
      { label: "Cybersecurity", href: "/services/cybersecurity" },
      { label: "Managed IT services", href: "/services/managed-it-services" },
      { label: "Cloud & infrastructure", href: "/services/cloud-infrastructure" },
      { label: "AI & data analytics", href: "/services/ai-data-analytics" },
    ],
    featured: {
      title: "Full-Stack Services",
      subtitle: "End-to-end digital delivery for enterprises",
      image:
        "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=900",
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
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
      { label: "Corporate responsibility", href: "/about" },
    ],
  },
  {
    label: "Careers",
    href: "/careers",
    description:
      "Join a team building technology that helps organizations across Africa, the Middle East, and global markets compete and grow.",
    links: [
      { label: "Open positions", href: "/careers" },
      { label: "Life at Harlow", href: "/careers" },
      { label: "Graduate programme", href: "/careers" },
      { label: "Apply", href: "/contact" },
    ],
    featured: {
      title: "We are hiring",
      subtitle: "Engineering, security, and client delivery roles in Lusaka",
      image:
        "https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
  },
  {
    label: "News",
    href: "/news",
    description:
      "Stay up to date with Harlow Digital — announcements, press releases, events, and more.",
    links: [
      { label: "Latest news", href: "/news" },
      { label: "Press releases", href: "/news" },
      { label: "Highlights", href: "/highlights" },
      { label: "Media resources", href: "/news" },
    ],
  },
];

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [navBottom, setNavBottom] = useState(80);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  /* Track where the bottom of the navbar sits so portaled overlays align */
  const updateNavBottom = () => {
    if (navRef.current) {
      const rect = navRef.current.getBoundingClientRect();
      setNavBottom(rect.bottom);
    }
  };

  useEffect(() => {
    updateNavBottom();
    window.addEventListener("scroll", updateNavBottom, { passive: true });
    window.addEventListener("resize", updateNavBottom);
    return () => {
      window.removeEventListener("scroll", updateNavBottom);
      window.removeEventListener("resize", updateNavBottom);
    };
  }, []);

  /* Re-measure when overlays open/close or route changes (TopBar height animates) */
  useLayoutEffect(() => {
    updateNavBottom();
  }, [location.pathname, mobileOpen, activeMenu]);

  /* Close on route change */
  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
    setActiveMenu(null);
  }, [location.pathname]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleMouseEnter = (label: string) => {
    clearTimeout(timeoutRef.current);
    setActiveMenu(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 150);
  };

  const activeData = megaMenus.find((m) => m.label === activeMenu);

  /* ── Mega menu overlay (desktop) — portaled to body ── */
  const megaMenuPortal = activeData
    ? createPortal(
        <div
          className="hidden lg:block"
          style={{
            position: "fixed",
            top: navBottom,
            left: 0,
            right: 0,
            zIndex: 9999,
            background: "rgba(4,10,22,0.97)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
          onMouseEnter={() => handleMouseEnter(activeData.label)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-[60px] py-6 sm:py-8 lg:py-10 flex flex-col lg:flex-row gap-8 lg:gap-10 xl:gap-16 min-w-0">
            {/* Description */}
            <div className="w-full lg:w-[220px] xl:w-[240px] shrink-0 min-w-0">
              <h3 className="font-head text-[26px] font-bold text-foreground mb-3">
                {activeData.label}
              </h3>
              <p className="text-[13px] text-slate leading-relaxed mb-7">
                {activeData.description}
              </p>
              <Link
                to={activeData.href}
                onClick={() => setActiveMenu(null)}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-foreground border border-foreground/20 rounded-full px-5 py-2.5 hover:border-foreground/50 hover:gap-3 transition-all"
              >
                Learn more <ArrowRight size={14} />
              </Link>
            </div>

            {/* Links */}
            <div className="flex-1 pt-1">
              <ul className="space-y-0.5">
                {activeData.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => setActiveMenu(null)}
                      className="flex items-center gap-2 text-[15px] text-slate hover:text-foreground transition-colors py-2.5 group"
                    >
                      {link.label}
                      <CaretRight
                        size={12}
                        weight="bold"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Featured card */}
            {activeData.featured && (
              <div className="w-full max-w-sm lg:max-w-none lg:w-[240px] xl:w-[260px] shrink-0 mx-auto lg:mx-0">
                <div className="rounded overflow-hidden border border-border">
                  <div className="h-[140px] bg-gradient-to-br from-blue to-cyan/20 flex items-center justify-center relative overflow-hidden">
                    {activeData.featured.image ? (
                      <>
                        <img
                          src={activeData.featured.image}
                          alt={activeData.featured.title}
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/20 to-transparent" />
                      </>
                    ) : (
                      <div className="w-10 h-10 rounded-full border-2 border-foreground/30" />
                    )}
                  </div>
                  <div className="bg-navy-2 p-4 text-center">
                    <h4 className="font-head text-[15px] font-bold text-foreground mb-0.5">
                      {activeData.featured.title}
                    </h4>
                    <p className="text-[12px] text-slate">
                      {activeData.featured.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )
    : null;

  /* ── Mobile overlay — portaled to body so CSS transform in parent can't break fixed positioning ── */
  const mobileMenuPortal = mobileOpen
    ? createPortal(
        <div
          className="lg:hidden overflow-y-auto overscroll-contain touch-pan-y"
          style={{
            position: "fixed",
            top: navBottom,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
            background: "rgba(4,10,22,0.98)",
            paddingBottom: "env(safe-area-inset-bottom, 0px)",
          }}
        >
          <div className="px-4 sm:px-6 py-6 sm:py-8 space-y-5 max-w-lg mx-auto w-full">
            {megaMenus.map((menu) => (
              <div key={menu.label} className="pb-2">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <Link
                    to={menu.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-head text-[19px] font-bold text-foreground block py-1"
                  >
                    {menu.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === menu.label ? null : menu.label
                      )
                    }
                    className="w-8 h-8 rounded-sm flex items-center justify-center text-slate hover:text-foreground hover:bg-white/5 transition-colors"
                    aria-label={`Toggle ${menu.label} sub-links`}
                    aria-expanded={mobileExpanded === menu.label}
                  >
                    <CaretDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        mobileExpanded === menu.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {mobileExpanded === menu.label && (
                  <ul className="space-y-1 pl-1 pt-1">
                    {menu.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="text-[13px] text-slate hover:text-foreground transition-colors block py-1.5"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block text-center text-[14px] font-semibold text-foreground bg-blue px-6 py-3 rounded-sm hover:bg-blue-2 transition-colors mt-2"
            >
              Contact us
            </Link>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <nav
        ref={navRef}
        className="relative z-50 flex h-20 w-full min-w-0 shrink-0 items-center justify-between gap-2 sm:gap-3 lg:grid lg:grid-cols-[minmax(0,auto)_1fr_auto] lg:justify-items-stretch lg:gap-4 px-3 sm:px-4 md:px-8 lg:px-[60px]"
        style={{
          background: "rgba(6,13,26,0.94)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Link to="/" className="flex min-w-0 flex-1 lg:flex-initial max-w-[min(100%,15rem)] sm:max-w-[min(100%,18rem)] lg:max-w-none items-center overflow-hidden">
          <img
            src="/logo-transparent.png"
            alt="Harlow Digital"
            className="logo-header"
            width={400}
            height={100}
            decoding="async"
          />
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex min-w-0 justify-center gap-3 xl:gap-5 2xl:gap-7 list-none">
          {megaMenus.map((menu) => (
            <li
              key={menu.label}
              onMouseEnter={() => handleMouseEnter(menu.label)}
              onMouseLeave={handleMouseLeave}
              className="relative"
            >
              <Link
                to={menu.href}
                className={`text-[12px] xl:text-[14px] font-medium transition-colors relative py-5 whitespace-nowrap ${
                  activeMenu === menu.label
                    ? "text-foreground"
                    : "text-slate hover:text-foreground"
                }`}
              >
                {menu.label}
                <span
                  className={`absolute bottom-[18px] left-0 right-0 h-[2px] bg-cyan transition-transform duration-300 origin-left ${
                    activeMenu === menu.label ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex justify-end shrink-0 gap-1.5 sm:gap-2 md:gap-3 items-center min-w-0">
          <button
            type="button"
            className="hidden lg:inline-flex items-center gap-1.5 text-[12px] xl:text-[13px] text-slate cursor-pointer hover:text-foreground transition-colors"
          >
            <MagnifyingGlass size={15} weight="regular" />
            <span className="hidden xl:inline">Search</span>
          </button>
          <Link
            to="/contact"
            className="hidden sm:inline-flex text-[12px] md:text-[13px] font-semibold text-foreground bg-blue px-3 md:px-5 py-2 rounded-sm hover:bg-blue-2 transition-colors whitespace-nowrap"
          >
            Contact us
          </Link>
          <button
            type="button"
            className="lg:hidden text-foreground p-1.5 min-w-[2.5rem] min-h-[2.5rem] rounded-sm flex items-center justify-center hover:bg-white/5 transition-colors touch-manipulation"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X size={20} />
            ) : (
              <span className="relative block w-5 h-4" aria-hidden="true">
                <span className="absolute left-0 top-0 h-[2px] w-full bg-current rounded-full" />
                <span className="absolute left-0 bottom-0 h-[2px] w-[70%] bg-current rounded-full" />
              </span>
            )}
          </button>
        </div>
      </nav>

      {megaMenuPortal}
      {mobileMenuPortal}
    </>
  );
};

export default Navbar;
