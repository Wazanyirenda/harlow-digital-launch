import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { getSupabase } from "@/lib/supabase";
import {
  Article,
  Briefcase,
  Buildings,
  ChatsCircle,
  Handshake,
  Newspaper,
  FileText,
  Star,
  Wrench,
  SquaresFour,
  ArrowSquareOut,
  SignOut,
} from "@phosphor-icons/react";

const navItems = [
  { to: "/admin",               label: "Dashboard",     Icon: SquaresFour, exact: true },
  { to: "/admin/news",          label: "News",          Icon: Newspaper },
  { to: "/admin/highlights",    label: "Highlights",    Icon: Star },
  { to: "/admin/insights",      label: "Insights",      Icon: Article },
  { to: "/admin/whitepapers",   label: "White papers",  Icon: FileText },
  { to: "/admin/client-stories", label: "Recent client stories", Icon: ChatsCircle },
  { to: "/admin/services",      label: "Services",      Icon: Wrench },
  { to: "/admin/industries",    label: "Industries",    Icon: Buildings },
  { to: "/admin/careers",       label: "Careers",       Icon: Briefcase },
  { to: "/admin/partners",      label: "Partners",      Icon: Handshake },
];

const AdminLayout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const sb = getSupabase();

  const signOut = async () => {
    await sb?.auth.signOut();
    navigate("/admin/login");
  };

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname === to || pathname.startsWith(to + "/");

  return (
    <div className="min-h-screen bg-[hsl(220,45%,5%)] text-foreground flex">
      {/* ── Sidebar ── */}
      <aside className="hidden md:flex flex-col w-60 shrink-0 border-r border-border min-h-screen sticky top-0 self-start h-screen">
        {/* Logo */}
        <div className="px-5 py-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/logo-transparent.png"
              alt="Harlow Digital"
              className="h-8 w-auto object-contain"
            />
          </Link>
          <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-slate/60 mt-2 pl-0.5">
            Content Studio
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ to, label, Icon, exact }) => {
            const active = isActive(to, exact);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-[13.5px] font-medium transition-colors ${
                  active
                    ? "bg-blue/15 text-foreground"
                    : "text-slate hover:text-foreground hover:bg-white/5"
                }`}
              >
                <Icon
                  size={17}
                  weight={active ? "fill" : "regular"}
                  className={active ? "text-cyan" : "text-slate/70"}
                />
                {label}
                {active && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-border space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-md text-[13px] text-slate hover:text-foreground hover:bg-white/5 transition-colors"
          >
            <ArrowSquareOut size={16} />
            View site
          </Link>
          <button
            onClick={signOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-[13px] text-slate hover:text-red-400 hover:bg-red-500/8 transition-colors"
          >
            <SignOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      {/* ── Mobile top bar ── */}
      <div className="md:hidden fixed top-0 inset-x-0 z-40 border-b border-border flex items-center justify-between px-4 h-14 bg-[hsl(220,45%,5%)]">
        <Link to="/" className="flex items-center">
          <img src="/logo-transparent.png" alt="Harlow Digital" className="h-7 w-auto" />
        </Link>
        <nav className="flex items-center gap-0.5 overflow-x-auto max-w-[min(100%,calc(100vw-5.5rem))] [-webkit-overflow-scrolling:touch] pr-1">
          {navItems.map(({ to, label, Icon, exact }) => {
            const active = isActive(to, exact);
            return (
              <Link
                key={to}
                to={to}
                aria-label={label}
                className={`p-2 rounded-md shrink-0 transition-colors ${
                  active ? "text-cyan" : "text-slate hover:text-foreground"
                }`}
              >
                <Icon size={18} weight={active ? "fill" : "regular"} />
              </Link>
            );
          })}
          <button onClick={signOut} aria-label="Sign out" className="p-2 rounded-md text-slate hover:text-red-400 transition-colors ml-1">
            <SignOut size={18} />
          </button>
        </nav>
      </div>

      {/* ── Main content ── */}
      <main className="flex-1 min-w-0 px-6 py-8 md:px-10 md:py-10 mt-14 md:mt-0 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
