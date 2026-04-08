import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Newspaper, Star, Briefcase, Handshake, ArrowRight } from "@phosphor-icons/react";
import { listNewsPostsAdmin, listHighlightPostsAdmin, listCareersAdmin, listPartnersAdmin } from "@/lib/cms-api";

const sections = [
  {
    to: "/admin/news",
    newTo: "/admin/news/new",
    label: "News",
    Icon: Newspaper,
    desc: "Announcements, press releases, and updates",
    color: "text-blue",
    bg: "bg-blue/10",
  },
  {
    to: "/admin/highlights",
    newTo: "/admin/highlights/new",
    label: "Highlights",
    Icon: Star,
    desc: "Long-form stories and editorial content",
    color: "text-cyan",
    bg: "bg-cyan/10",
  },
  {
    to: "/admin/careers",
    newTo: "/admin/careers/new",
    label: "Careers",
    Icon: Briefcase,
    desc: "Open roles and job postings",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
  {
    to: "/admin/partners",
    newTo: "/admin/partners/new",
    label: "Partners",
    Icon: Handshake,
    desc: "Company logos for homepage carousel",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
];

const AdminDashboard = () => {
  const { data: news = [] } = useQuery({ queryKey: ["admin", "news"], queryFn: listNewsPostsAdmin });
  const { data: highlights = [] } = useQuery({ queryKey: ["admin", "highlights"], queryFn: listHighlightPostsAdmin });
  const { data: careers = [] } = useQuery({ queryKey: ["admin", "careers"], queryFn: listCareersAdmin });
  const { data: partners = [] } = useQuery({ queryKey: ["admin", "partners"], queryFn: listPartnersAdmin });

  const counts = [news.length, highlights.length, careers.length, partners.length];

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-head text-[28px] font-bold text-foreground mb-1">Dashboard</h1>
        <p className="text-slate text-[14px]">
          Content published here is live on the public site.
        </p>
      </div>

      {/* Section cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {sections.map((s, i) => (
          <Link
            key={s.to}
            to={s.to}
            className="group border border-border rounded-lg p-5 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04] transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-9 h-9 rounded-md ${s.bg} flex items-center justify-center`}>
                <s.Icon size={18} weight="duotone" className={s.color} />
              </div>
              <span className="text-[11px] font-semibold text-slate/60 bg-white/5 px-2 py-0.5 rounded-full">
                {counts[i]} total
              </span>
            </div>
            <p className="font-head font-semibold text-foreground text-[15px] mb-0.5">{s.label}</p>
            <p className="text-slate text-[12px] leading-snug mb-4">{s.desc}</p>
            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-cyan opacity-0 group-hover:opacity-100 transition-opacity">
              Manage <ArrowRight size={12} weight="bold" />
            </span>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="font-head text-[13px] font-semibold uppercase tracking-widest text-slate/50 mb-4">
          Quick create
        </h2>
        <div className="flex flex-wrap gap-3">
          {sections.map((s) => (
            <Link
              key={s.newTo}
              to={s.newTo}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-slate border border-border rounded-md px-4 py-2 hover:text-foreground hover:border-white/25 hover:bg-white/5 transition-all"
            >
              <s.Icon size={14} weight="regular" />
              New {s.label.toLowerCase().replace(/s$/, "")}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
