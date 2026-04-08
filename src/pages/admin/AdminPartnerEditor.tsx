import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FloppyDisk, ArrowLeft, UploadSimple } from "@phosphor-icons/react";
import { getPartnerById } from "@/lib/cms-api";
import { getSupabase } from "@/lib/supabase";
import { FieldGroup, inputCls, SectionCard } from "./AdminUI";
import { toast } from "sonner";

const empty = {
  name: "",
  logo_url: "",
  website_url: "",
  sort_order: 0,
  published: true,
};

const AdminPartnerEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const isNew = id === "new";
  const sb = getSupabase();

  const { data: existing, isLoading } = useQuery({
    queryKey: ["admin", "partner", id],
    queryFn: () => getPartnerById(id!),
    enabled: Boolean(id) && !isNew,
  });

  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (existing) {
      setForm({
        name: existing.name,
        logo_url: existing.logo_url ?? "",
        website_url: existing.website_url ?? "",
        sort_order: existing.sort_order,
        published: existing.published,
      });
    }
  }, [existing]);

  const uploadLogo = async (file: File) => {
    if (!sb) {
      toast.error("Supabase is not configured.");
      return;
    }
    setUploading(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const safeName = file.name.toLowerCase().replace(/[^a-z0-9.\-_]/g, "-");
      const path = `partners/${Date.now()}-${safeName.replace(`.${ext}`, "")}.${ext}`;
      const { error } = await sb.storage.from("partners-logos").upload(path, file, {
        upsert: true,
        contentType: file.type || "image/png",
      });
      if (error) throw error;
      const { data } = sb.storage.from("partners-logos").getPublicUrl(path);
      setForm((f) => ({ ...f, logo_url: data.publicUrl }));
      toast.success("Logo uploaded");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Logo upload failed");
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    if (!sb) {
      toast.error("Supabase is not configured.");
      return;
    }
    if (!form.name.trim()) {
      toast.error("Company name is required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        logo_url: form.logo_url.trim() || null,
        website_url: form.website_url.trim() || null,
        sort_order: form.sort_order,
        published: form.published,
      };
      if (isNew) {
        const { error } = await sb.from("partner_companies").insert(payload);
        if (error) throw error;
        toast.success("Partner created");
      } else {
        const { error } = await sb.from("partner_companies").update(payload).eq("id", id!);
        if (error) throw error;
        toast.success("Saved");
      }
      await qc.invalidateQueries({ queryKey: ["admin", "partners"] });
      await qc.invalidateQueries({ queryKey: ["partners"] });
      navigate("/admin/partners");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (!isNew && isLoading) {
    return (
      <div className="max-w-3xl animate-pulse space-y-3 mt-2">
        <div className="h-5 w-24 bg-white/10 rounded" />
        <div className="h-8 w-56 bg-white/10 rounded" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <Link
          to="/admin/partners"
          className="inline-flex items-center gap-1.5 text-[12px] text-slate hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft size={12} weight="bold" />
          All partners
        </Link>
        <h1 className="font-head text-[26px] font-bold text-foreground">
          {isNew ? "New partner" : "Edit partner"}
        </h1>
      </div>

      <div className="space-y-4">
        <SectionCard>
          <div className="space-y-5">
            <FieldGroup label="Company name" htmlFor="name">
              <input
                id="name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputCls}
                placeholder="Company name"
              />
            </FieldGroup>

            <FieldGroup label="Company logo" hint="Upload PNG/SVG/WEBP. This appears in the homepage carousel.">
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 text-[13px] font-medium text-foreground bg-white/5 border border-border hover:border-white/25 px-4 py-2 rounded-md cursor-pointer transition-colors">
                  <UploadSimple size={14} />
                  {uploading ? "Uploading…" : "Upload logo"}
                  <input
                    type="file"
                    accept="image/png,image/svg+xml,image/webp,image/jpeg"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadLogo(file);
                      e.currentTarget.value = "";
                    }}
                  />
                </label>
                {form.logo_url && (
                  <img
                    src={form.logo_url}
                    alt={form.name || "Partner logo preview"}
                    className="h-10 w-auto max-w-[140px] object-contain bg-white/5 border border-border rounded px-2"
                  />
                )}
              </div>
            </FieldGroup>

            <FieldGroup label="Logo URL (optional manual)">
              <input
                value={form.logo_url}
                onChange={(e) => setForm((f) => ({ ...f, logo_url: e.target.value }))}
                className={inputCls}
                placeholder="https://..."
              />
            </FieldGroup>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldGroup label="Website URL (optional)">
                <input
                  value={form.website_url}
                  onChange={(e) => setForm((f) => ({ ...f, website_url: e.target.value }))}
                  className={inputCls}
                  placeholder="https://company.com"
                />
              </FieldGroup>
              <FieldGroup label="Sort order" hint="Lower = appears first.">
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) => setForm((f) => ({ ...f, sort_order: Number(e.target.value) || 0 }))}
                  className={inputCls}
                />
              </FieldGroup>
            </div>

            <label className="flex items-center gap-3 cursor-pointer select-none">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 rounded-full border border-border bg-white/5 peer-checked:bg-cyan/30 peer-checked:border-cyan/50 transition-colors" />
                <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-slate/60 peer-checked:bg-cyan peer-checked:translate-x-4 transition-all" />
              </div>
              <span className="text-[13px] text-slate">Published</span>
            </label>
          </div>
        </SectionCard>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          type="button"
          disabled={saving || uploading}
          onClick={save}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground bg-blue hover:bg-blue-2 disabled:opacity-50 px-5 py-2.5 rounded-md transition-colors"
        >
          <FloppyDisk size={15} weight="bold" />
          {saving ? "Saving…" : "Save"}
        </button>
        <Link
          to="/admin/partners"
          className="inline-flex items-center text-[13px] font-medium text-slate border border-border rounded-md px-4 py-2.5 hover:text-foreground hover:border-white/25 transition-all"
        >
          Cancel
        </Link>
      </div>
    </div>
  );
};

export default AdminPartnerEditor;
