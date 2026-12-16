import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { MagnifyingGlass, CaretRight, ArrowRight, CaretDown, X, List } from "@phosphor-icons/react";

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

interface NavbarProps {
  /** Sits transparently over a dark hero instead of on the cream ground */
  overlay?: boolean;
}

const Navbar = ({ overlay = false }: NavbarProps) => {
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [navBottom, setNavBottom] = useState(80);
  const [scrolled, setScrolled] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  /* Track where the bottom of the navbar sits so portaled overlays align */
  const updateNavBottom = () => {
    if (navRef.current) {
      const rect = navRef.current.getBoundingClientRect();
      setNavBottom(rect.bottom);
    }
    setScrolled(window.scrollY > 12);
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
            paddingInline: "var(--shell)",
            paddingBottom: "var(--shell)",
          }}
          onMouseEnter={() => handleMouseEnter(activeData.label)}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className="block block-white mx-auto max-w-[var(--container)] p-4"
            style={{ boxShadow: "0 24px 48px -28px hsl(36 10% 20% / 0.4)" }}
          >
          <div className="flex min-w-0 flex-col gap-4 lg:flex-row">
            {/* Standing card — same treatment as the services panel */}
            <div className="block block-ink on-ink relative flex w-full shrink-0 flex-col justify-between overflow-hidden p-7 lg:w-[19rem]">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full"
                style={{ background: "hsl(var(--sage) / 0.14)" }}
              />
              <div className="relative">
                <p className="eyebrow mb-3">Explore</p>
                <h3 className="mb-3 text-h3 text-white">{activeData.label}</h3>
                <p className="text-small leading-relaxed text-white/75">
                  {activeData.description}
                </p>
              </div>
              <Link
                to={activeData.href}
                onClick={() => setActiveMenu(null)}
                className="btn btn-white btn-sm relative mt-7 self-start"
              >
                Learn more
                <ArrowRight size={14} weight="bold" />
              </Link>
            </div>

            {/* Links */}
            <div className="flex-1 px-2 py-3 lg:px-6">
              <ul>
                {activeData.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => setActiveMenu(null)}
                      className="group -mx-3 flex items-center justify-between gap-2 rounded-md border-b border-border px-3 py-3.5 text-base text-foreground transition-colors last:border-0 hover:bg-paper-2"
                    >
                      {link.label}
                      <CaretRight
                        size={13}
                        weight="bold"
                        className="text-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Featured card */}
            {activeData.featured && (
              <div className="mx-auto w-full max-w-sm shrink-0 lg:mx-0 lg:w-[16rem] xl:w-[17rem]">
                <div className="block block-white h-full overflow-hidden border border-border">
                  <div className="relative flex h-[9.5rem] items-center justify-center overflow-hidden bg-paper-2">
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
                      <div className="h-10 w-10 rounded-full border-2 border-foreground/20" />
                    )}
                  </div>
                  <div className="p-5">
                    <h4 className="font-head text-small font-bold text-foreground mb-1">
                      {activeData.featured.title}
                    </h4>
                    <p className="text-meta leading-relaxed text-slate-2">
                      {activeData.featured.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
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
            background: "#fff",
            paddingBottom: "env(safe-area-inset-bottom, 0px)",
          }}
        >
          <div className="px-4 sm:px-6 py-6 sm:py-8 space-y-5 max-w-lg mx-auto w-full">
            {megaMenus.map((menu) => (
              <div key={menu.label} className="border-b border-border pb-3 last:border-0">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <Link
                    to={menu.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 font-head text-h4 font-semibold text-foreground"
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
                          className="block py-2 text-small text-slate-2 transition-colors hover:text-foreground"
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
              className="btn btn-primary mt-4 w-full"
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
        className="relative z-50 mx-auto flex w-full min-w-0 shrink-0 items-center justify-between gap-2 rounded-full px-4 transition-all duration-300 ease-out sm:gap-3 sm:px-6 lg:grid lg:grid-cols-[minmax(0,auto)_1fr_auto] lg:justify-items-stretch lg:gap-4"
        style={{
          height: scrolled ? "3.75rem" : "4.5rem",
          marginTop: overlay ? "0.75rem" : "0.5rem",
          marginInline: "var(--shell)",
          maxWidth: "calc(100% - 2 * var(--shell))",
          background:
            overlay && !scrolled ? "transparent" : "hsl(0 0% 100% / 0.9)",
          backdropFilter: overlay && !scrolled ? "none" : "blur(18px)",
          WebkitBackdropFilter: overlay && !scrolled ? "none" : "blur(18px)",
          border:
            overlay && !scrolled
              ? "1px solid transparent"
              : "1px solid hsl(var(--border))",
          boxShadow:
            overlay && !scrolled
              ? "none"
              : "0 8px 24px -16px hsl(36 10% 20% / 0.35)",
        }}
      >
        <Link to="/" className="flex min-w-0 flex-1 lg:flex-initial max-w-[min(100%,15rem)] sm:max-w-[min(100%,18rem)] lg:max-w-none items-center overflow-hidden">
          <img
            src={overlay && !scrolled ? "/logo-white.png" : "/logo-ink.png"}
            alt="Harlow Digital"
            className="logo-header"
            width={400}
            height={100}
            decoding="async"
          />
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden min-w-0 list-none justify-center gap-5 xl:gap-7 2xl:gap-9 lg:flex">
          {megaMenus.map((menu) => {
            const isActive =
              activeMenu === menu.label || location.pathname.startsWith(menu.href);
            return (
              <li
                key={menu.label}
                onMouseEnter={() => handleMouseEnter(menu.label)}
                onMouseLeave={handleMouseLeave}
                className="relative"
              >
                <Link
                  to={menu.href}
                  data-active={isActive}
                  className={`whitespace-nowrap text-small transition-colors ${
                    overlay && !scrolled
                      ? isActive
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : isActive
                        ? "text-foreground"
                        : "text-slate hover:text-foreground"
                  }`}
                >
                  {menu.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex justify-end shrink-0 gap-1.5 sm:gap-2 md:gap-3 items-center min-w-0">
          <button
            type="button"
            aria-label="Search"
            className={`hidden h-9 cursor-pointer items-center gap-2 rounded-full px-3 text-meta transition-colors lg:inline-flex ${
              overlay && !scrolled
                ? "text-white/70 hover:text-white"
                : "text-slate-2 hover:text-foreground"
            }`}
          >
            <MagnifyingGlass size={15} weight="regular" />
            <span className="hidden xl:inline">Search</span>
          </button>
          <Link
            to="/contact"
            className={`btn btn-sm hidden sm:inline-flex ${
              overlay && !scrolled ? "btn-white" : "btn-primary"
            }`}
          >
            Contact us
          </Link>
          <button
            type="button"
            className={`flex min-h-[2.5rem] min-w-[2.5rem] touch-manipulation items-center justify-center rounded-full border p-1.5 transition-colors lg:hidden ${
              overlay && !scrolled
                ? "border-white/70 text-white"
                : "border-border text-foreground"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X size={19} weight="bold" />
            ) : (
              <List size={19} weight="bold" />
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
