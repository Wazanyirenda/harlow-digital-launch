import { useEffect, useRef } from "react";
import { Search } from "lucide-react";

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);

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

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 h-[72px] px-6 md:px-[60px] flex items-center justify-between border-b border-border"
      style={{
        background: "rgba(6,13,26,0.92)",
        backdropFilter: "blur(20px)",
      }}
    >
      <a href="#" className="font-head text-[22px] font-extrabold tracking-tight text-foreground">
        Harlow<span className="text-cyan">.</span>
      </a>
      <ul className="hidden md:flex gap-10 list-none">
        {["Insights", "Industries", "Services", "About us", "News"].map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-[15px] text-slate hover:text-foreground transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-px after:bg-cyan after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex gap-4 items-center">
        <span className="hidden md:flex items-center gap-1 text-[13px] text-slate cursor-pointer hover:text-foreground transition-colors">
          Search <Search size={14} />
        </span>
        <button className="text-[13px] font-medium text-foreground bg-blue px-[22px] py-[9px] rounded-sm border-none cursor-pointer hover:bg-blue-2 transition-colors">
          Contact us
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
