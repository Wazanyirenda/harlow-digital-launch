import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { PencilSimple, Plus } from "@phosphor-icons/react";
import { listPartnersAdmin } from "@/lib/cms-api";
import { StatusBadge } from "./AdminUI";
import { AdminDeleteButton } from "./AdminDeleteButton";

const AdminPartnersList = () => {
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin", "partners"],
    queryFn: listPartnersAdmin,
  });

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-head text-[26px] font-bold text-foreground">Partners</h1>
          <p className="text-slate text-[13px] mt-0.5">{data.length} compan{data.length !== 1 ? "ies" : "y"}</p>
        </div>
        <Link
          to="/admin/partners/new"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground bg-blue hover:bg-blue-2 px-4 py-2 rounded-md transition-colors"
        >
          <Plus size={14} weight="bold" />
          New partner
        </Link>
      </div>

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
          <p className="text-slate text-[14px] mb-3">No partners yet.</p>
          <Link to="/admin/partners/new" className="text-cyan text-[13px] font-semibold hover:underline">
            Create your first partner →
          </Link>
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-2.5 bg-white/[0.03] border-b border-border items-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Company</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Order</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate/50">Status</span>
            <span className="w-10 shrink-0" aria-hidden />
          </div>
          <ul className="divide-y divide-border">
            {data.map((partner) => (
              <li key={partner.id} className="flex items-stretch">
                <Link
                  to={`/admin/partners/${partner.id}`}
                  className="flex-1 grid grid-cols-[1fr_auto_auto] gap-4 items-center px-5 py-4 min-w-0 hover:bg-white/[0.025] transition-colors group"
                >
                  <div className="min-w-0 flex items-center gap-3">
                    {partner.logo_url ? (
                      <img
                        src={partner.logo_url}
                        alt={partner.name}
                        className="h-10 sm:h-12 w-auto max-w-[120px] sm:max-w-[140px] object-contain opacity-90"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="h-7 px-2 rounded bg-white/5 text-slate/70 text-[10px] flex items-center">
                        No logo
                      </div>
                    )}
                    <p className="font-medium text-foreground text-[14px] truncate group-hover:text-cyan transition-colors">
                      {partner.name}
                    </p>
                  </div>
                  <span className="text-[12px] text-slate shrink-0">#{partner.sort_order}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge published={partner.published} />
                    <PencilSimple size={14} className="text-slate/40 group-hover:text-slate transition-colors" />
                  </div>
                </Link>
                <div className="flex items-center pr-2 border-l border-border/40">
                  <AdminDeleteButton
                    table="partner_companies"
                    rowId={partner.id}
                    label={partner.name}
                    invalidateQueryKeys={[
                      ["admin", "partners"],
                      ["partners"],
                      ["partners", "carousel"],
                      ["partners", "page"],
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

export default AdminPartnersList;
