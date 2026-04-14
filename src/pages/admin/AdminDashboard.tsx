import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Newspaper,
  Star,
  Briefcase,
  Handshake,
  ArrowRight,
  Wrench,
  Buildings,
  Article,
  ChatsCircle,
  FileText,
} from "@phosphor-icons/react";
import {
  listNewsPostsAdmin,
  listHighlightPostsAdmin,
  listInsightPostsAdmin,
  listClientStoriesAdmin,
  listCareersAdmin,
  listPartnersAdmin,
  listServicesAdmin,
  listIndustriesAdmin,
  listWhitepapersAdmin,
} from "@/lib/cms-api";

const sections = [
  {
    to: "/admin/news",
    newTo: "/admin/news/new",
    label: "News",
    singular: "news article",
    Icon: Newspaper,
    desc: "Announcements, press releases, and updates",
    color: "text-blue",
    bg: "bg-blue/10",
  },
  {
    to: "/admin/highlights",
    newTo: "/admin/highlights/new",
    label: "Highlights",
    singular: "highlight",
    Icon: Star,
    desc: "Long-form stories and editorial content",
    color: "text-cyan",
    bg: "bg-cyan/10",
  },
  {
    to: "/admin/insights",
    newTo: "/admin/insights/new",
    label: "Insights",
    singular: "insight",
    Icon: Article,
    desc: "Thought leadership and research articles",
    color: "text-sky-300",
    bg: "bg-sky-400/10",
  },
  {
    to: "/admin/whitepapers",
    newTo: "/admin/whitepapers/new",
    label: "White papers",
    singular: "white paper",
    Icon: FileText,
    desc: "Downloadable briefs and research reports",
    color: "text-indigo-300",
    bg: "bg-indigo-400/10",
  },
  {
    to: "/admin/client-stories",
    newTo: "/admin/client-stories/new",
    label: "Recent client stories",
    singular: "client story",
    Icon: ChatsCircle,
    desc: "Slides on the homepage hero strip (tag, title, description, optional link)",
    color: "text-teal-300",
    bg: "bg-teal-400/10",
  },
  {
    to: "/admin/services",
    newTo: "/admin/services/new",
    label: "Services",
    singular: "service",
    Icon: Wrench,
    desc: "Service pages and detail content",
    color: "text-orange-300",
    bg: "bg-orange-300/10",
  },
  {
    to: "/admin/industries",
    newTo: "/admin/industries/new",
    label: "Industries",
    singular: "industry",
    Icon: Buildings,
    desc: "Industry pages and sector detail content",
    color: "text-fuchsia-300",
    bg: "bg-fuchsia-300/10",
  },
  {
    to: "/admin/careers",
    newTo: "/admin/careers/new",
    label: "Careers",
    singular: "career",
    Icon: Briefcase,
    desc: "Open roles and job postings",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
  {
    to: "/admin/partners",
    newTo: "/admin/partners/new",
    label: "Partners",
    singular: "partner",
    Icon: Handshake,
    desc: "Company logos for homepage carousel",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
];

const AdminDashboard = () => {
  const { data: news = [] } = useQuery({ queryKey: ["admin", "news"], queryFn: listNewsPostsAdmin });
  const { data: highlights = [] } = useQuery({ queryKey: ["admin", "highlights"], queryFn: listHighlightPostsAdmin });
  const { data: insights = [] } = useQuery({ queryKey: ["admin", "insights"], queryFn: listInsightPostsAdmin });
  const { data: whitepapers = [] } = useQuery({ queryKey: ["admin", "whitepapers"], queryFn: listWhitepapersAdmin });
  const { data: clientStories = [] } = useQuery({
    queryKey: ["admin", "client-stories"],
    queryFn: listClientStoriesAdmin,
  });
  const { data: services = [] } = useQuery({ queryKey: ["admin", "services"], queryFn: listServicesAdmin });
  const { data: industries = [] } = useQuery({ queryKey: ["admin", "industries"], queryFn: listIndustriesAdmin });
  const { data: careers = [] } = useQuery({ queryKey: ["admin", "careers"], queryFn: listCareersAdmin });
  const { data: partners = [] } = useQuery({ queryKey: ["admin", "partners"], queryFn: listPartnersAdmin });

  const counts = [
    news.length,
    highlights.length,
    insights.length,
    whitepapers.length,
    clientStories.length,
    services.length,
    industries.length,
    careers.length,
    partners.length,
  ];

  return (
    <div className="max-w-4xl">
      <div className="mb-10">
        <h1 className="font-head text-[28px] font-bold text-foreground mb-1">Dashboard</h1>
        <p className="text-slate text-[14px]">
          Content published here is live on the public site.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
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
              New {s.singular}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
