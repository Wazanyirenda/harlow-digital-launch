import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { PencilSimple, Plus } from "@phosphor-icons/react";
import { listNewsPostsAdmin } from "@/lib/cms-api";
import { StatusBadge } from "./AdminUI";
import { AdminDeleteButton } from "./AdminDeleteButton";
import { format } from "date-fns";

const AdminNewsList = () => {
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin", "news"],
    queryFn: listNewsPostsAdmin,
  });

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-head text-[26px] font-bold text-foreground">News</h1>
          <p className="text-slate text-[13px] mt-0.5">{data.length} article{data.length !== 1 ? "s" : ""}</p>
        </div>
        <Link
          to="/admin/news/new"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground bg-blue hover:bg-blue-2 px-4 py-2 rounded-md transition-colors"
        >
          <Plus size={14} weight="bold" />
          New article
        </Link>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="border border-border rounded-lg divide-y divide-border">
          {[1, 2, 3].map((i) => (
            <div key={i} className="px-5 py-4 animate-pulse">
              <div className="h-3 w-48 bg-white/10 rounded mb-2" />
              <div className="h-4 w-80 bg-white/10 rounded" />
            </div>
          ))}
        </div>
      ) : data.length === 0 ? (
        <div className="border border-border border-dashed rounded-lg px-6 py-12 text-center">
          <p className="text-slate text-[14px] mb-3">No articles yet.</p>
          <Link to="/admin/news/new" className="text-cyan text-[13px] font-semibold hover:underline">
            Create your first article →
          </Link>
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-2.5 bg-white/[0.03] border-b border-border items-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Title</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Date</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Status</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50 w-10 text-right" aria-hidden />
          </div>
          <ul className="divide-y divide-border">
            {data.map((post) => (
              <li key={post.id} className="flex items-stretch">
                <Link
                  to={`/admin/news/${post.id}`}
                  className="flex-1 grid grid-cols-[1fr_auto_auto] gap-4 items-center px-5 py-4 min-w-0 hover:bg-white/[0.025] transition-colors group"
                >
                  <div className="min-w-0 flex items-center gap-4">
                    <div className="w-20 h-12 shrink-0 overflow-hidden rounded border border-border bg-white/[0.03]">
                      {post.cover_image_url ? (
                        <img
                          src={post.cover_image_url}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-slate/40">
                          No image
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-foreground text-[14px] truncate group-hover:text-cyan transition-colors">
                        {post.title}
                      </p>
                      <p className="text-[11px] text-slate/50 font-mono mt-0.5 truncate">{post.slug}</p>
                    </div>
                  </div>
                  <span className="text-[12px] text-slate shrink-0">
                    {post.published_at
                      ? format(new Date(post.published_at), "MMM d, yyyy")
                      : "—"}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge published={post.published} />
                    <PencilSimple size={14} className="text-slate/40 group-hover:text-slate transition-colors" />
                  </div>
                </Link>
                <div className="flex items-center pr-2 border-l border-border/40">
                  <AdminDeleteButton
                    table="news_posts"
                    rowId={post.id}
                    label={post.title}
                    invalidateQueryKeys={[
                      ["admin", "news"],
                      ["news"],
                      ["news", "latest"],
                    ]}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AdminNewsList;
