import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Trash } from "@phosphor-icons/react";
import { getSupabase } from "@/lib/supabase";
import { toast } from "sonner";

type Props = {
  /** Supabase table name */
  table: string;
  rowId: string;
  /** Shown in confirm dialog */
  label: string;
  /** Query keys to invalidate after delete (each entry is one full queryKey array) */
  invalidateQueryKeys: readonly (readonly string[])[];
};

/**
 * Deletes a row by id. Stops click propagation so it can sit next to row links.
 */
export function AdminDeleteButton({ table, rowId, label, invalidateQueryKeys }: Props) {
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);

  const onClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm(`Delete "${label}"? This cannot be undone.`)) return;
    const sb = getSupabase();
    if (!sb) {
      toast.error("Supabase is not configured.");
      return;
    }
    setBusy(true);
    try {
      const { error } = await sb.from(table).delete().eq("id", rowId);
      if (error) throw error;
      toast.success("Deleted");
      for (const key of invalidateQueryKeys) {
        await qc.invalidateQueries({ queryKey: [...key] });
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      title="Delete"
      className="p-2 rounded-md text-slate/50 hover:text-rose-400 hover:bg-rose-500/10 transition-colors disabled:opacity-40 shrink-0"
      aria-label={`Delete ${label}`}
    >
      <Trash size={16} weight="bold" />
    </button>
  );
}
