import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { PencilSimple, Plus } from "@phosphor-icons/react";
import { listCareersAdmin } from "@/lib/cms-api";
import { StatusBadge } from "./AdminUI";
import { AdminDeleteButton } from "./AdminDeleteButton";

const AdminCareersList = () => {
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin", "careers"],
    queryFn: listCareersAdmin,
  });

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-head text-[26px] font-bold text-foreground">Careers</h1>
          <p className="text-slate text-[13px] mt-0.5">{data.length} open role{data.length !== 1 ? "s" : ""}</p>
        </div>
        <Link
          to="/admin/careers/new"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground bg-blue hover:bg-blue-2 px-4 py-2 rounded-md transition-colors"
        >
          <Plus size={14} weight="bold" />
          New role
        </Link>
      </div>

      {isLoading ? (
        <div className="border border-border rounded-lg divide-y divide-border">
          {[1, 2, 3].map((i) => (
            <div key={i} className="px-5 py-4 animate-pulse">
              <div className="h-3 w-32 bg-white/10 rounded mb-2" />
              <div className="h-4 w-64 bg-white/10 rounded" />
            </div>
          ))}
        </div>
      ) : data.length === 0 ? (
        <div className="border border-border border-dashed rounded-lg px-6 py-12 text-center">
          <p className="text-slate text-[14px] mb-3">No roles yet.</p>
          <Link to="/admin/careers/new" className="text-cyan text-[13px] font-semibold hover:underline">
            Post your first role →
          </Link>
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-2.5 bg-white/[0.03] border-b border-border items-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Role</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Location</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Status</span>
            <span className="w-10 shrink-0" aria-hidden />
          </div>
          <ul className="divide-y divide-border">
            {data.map((job) => (
              <li key={job.id} className="flex items-stretch">
                <Link
                  to={`/admin/careers/${job.id}`}
                  className="flex-1 grid grid-cols-[1fr_auto_auto] gap-4 items-center px-5 py-4 min-w-0 hover:bg-white/[0.025] transition-colors group"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-foreground text-[14px] truncate group-hover:text-cyan transition-colors">
                      {job.title}
                    </p>
                    <p className="text-[11px] text-slate/50 font-mono mt-0.5 truncate">{job.slug}</p>
                  </div>
                  <span className="text-[12px] text-slate shrink-0">{job.location ?? "—"}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge published={job.published} />
                    <PencilSimple size={14} className="text-slate/40 group-hover:text-slate transition-colors" />
                  </div>
                </Link>
                <div className="flex items-center pr-2 border-l border-border/40">
                  <AdminDeleteButton
                    table="career_positions"
                    rowId={job.id}
                    label={job.title}
                    invalidateQueryKeys={[
                      ["admin", "careers"],
                      ["careers"],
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

export default AdminCareersList;
