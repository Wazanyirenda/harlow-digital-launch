import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FloppyDisk, ArrowLeft } from "@phosphor-icons/react";
import { getIndustryById } from "@/lib/cms-api";
import { getSupabase } from "@/lib/supabase";
import { slugify } from "@/lib/slug";
import { industryIconOptions } from "@/lib/content-icons";
import { CoverImageField } from "./CoverImageField";
import { FieldGroup, inputCls, textareaCls, SectionCard } from "./AdminUI";
import { toast } from "sonner";

const empty = {
  slug: "",
  name: "",
  short_desc: "",
  overview: "",
  icon_key: "buildings",
  solutions: "",
  outcomes: "",
  sort_order: 0,
  published: true,
  cover_image_url: "",
};

const parseLines = (value: string) =>
  value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

const AdminIndustryEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const isNew = id === "new";
  const sb = getSupabase();

  const { data: existing, isLoading } = useQuery({
    queryKey: ["admin", "industry", id],
    queryFn: () => getIndustryById(id!),
    enabled: Boolean(id) && !isNew,
  });

  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setForm({
        slug: existing.slug,
        name: existing.name,
        short_desc: existing.short_desc,
        overview: existing.overview,
        icon_key: existing.icon_key ?? "buildings",
        solutions: existing.solutions.join("\n"),
        outcomes: existing.outcomes.join("\n"),
        sort_order: existing.sort_order,
        published: existing.published,
        cover_image_url: existing.cover_image_url ?? "",
      });
    }
  }, [existing]);

  const save = async () => {
    if (!sb) {
      toast.error("Supabase is not configured.");
      return;
    }
    if (!form.name.trim() || !form.overview.trim() || !form.short_desc.trim()) {
      toast.error("Name, short description, and overview are required.");
      return;
    }
    const slug = form.slug.trim() || slugify(form.name);
    const payload = {
      slug,
      name: form.name.trim(),
      short_desc: form.short_desc.trim(),
      overview: form.overview.trim(),
      icon_key: form.icon_key.trim() || null,
      solutions: parseLines(form.solutions),
      outcomes: parseLines(form.outcomes),
      sort_order: form.sort_order,
      published: form.published,
      cover_image_url: form.cover_image_url.trim() || null,
    };

    setSaving(true);
    try {
      if (isNew) {
        const { error } = await sb.from("industry_sectors").insert(payload);
        if (error) throw error;
        toast.success("Industry created");
      } else {
        const { error } = await sb.from("industry_sectors").update(payload).eq("id", id!);
        if (error) throw error;
        toast.success("Saved");
      }
      await qc.invalidateQueries({ queryKey: ["admin", "industries"] });
      await qc.invalidateQueries({ queryKey: ["industries"] });
      navigate("/admin/industries");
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
          to="/admin/industries"
          className="inline-flex items-center gap-1.5 text-[12px] text-slate hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft size={12} weight="bold" />
          All industries
        </Link>
        <h1 className="font-head text-[26px] font-bold text-foreground">
          {isNew ? "New industry" : "Edit industry"}
        </h1>
      </div>

      <div className="space-y-4">
        <SectionCard>
          <div className="space-y-5">
            <FieldGroup label="Name" htmlFor="name">
              <input
                id="name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputCls}
                placeholder="Industry name"
              />
            </FieldGroup>

            <FieldGroup label="Short description" hint="Used in cards and SEO." htmlFor="short-desc">
              <textarea
                id="short-desc"
                rows={2}
                value={form.short_desc}
                onChange={(e) => setForm((f) => ({ ...f, short_desc: e.target.value }))}
                className={textareaCls}
                placeholder="One or two sentence summary…"
              />
            </FieldGroup>

            <CoverImageField
              folder="industries"
              value={form.cover_image_url}
              onChange={(cover_image_url) => setForm((f) => ({ ...f, cover_image_url }))}
              disabled={saving}
            />

            <FieldGroup label="Overview" hint="Main intro on the industry detail page." htmlFor="overview">
              <textarea
                id="overview"
                rows={6}
                value={form.overview}
                onChange={(e) => setForm((f) => ({ ...f, overview: e.target.value }))}
                className={textareaCls}
                placeholder="Overview..."
              />
            </FieldGroup>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldGroup label="Solutions we provide" hint="One item per line." htmlFor="solutions">
                <textarea
                  id="solutions"
                  rows={8}
                  value={form.solutions}
                  onChange={(e) => setForm((f) => ({ ...f, solutions: e.target.value }))}
                  className={`${textareaCls} font-mono text-[12.5px]`}
                  placeholder={"Operational dashboards\nSite connectivity"}
                />
              </FieldGroup>
              <FieldGroup label="Results we target" hint="One item per line." htmlFor="outcomes">
                <textarea
                  id="outcomes"
                  rows={8}
                  value={form.outcomes}
                  onChange={(e) => setForm((f) => ({ ...f, outcomes: e.target.value }))}
                  className={`${textareaCls} font-mono text-[12.5px]`}
                  placeholder={"Better visibility\nImproved efficiency"}
                />
              </FieldGroup>
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <h2 className="font-head font-semibold text-[13px] text-foreground/70 uppercase tracking-wider mb-4">
            Metadata
          </h2>
          <div className="space-y-4">
            <FieldGroup label="Slug" hint="Auto-generated from name if blank." htmlFor="slug">
              <input
                id="slug"
                value={form.slug}
                placeholder={form.name ? slugify(form.name) : "auto-from-name"}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                className={`${inputCls} font-mono text-[12.5px]`}
              />
            </FieldGroup>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldGroup label="Icon" htmlFor="icon">
                <select
                  id="icon"
                  value={form.icon_key}
                  onChange={(e) => setForm((f) => ({ ...f, icon_key: e.target.value }))}
                  className={inputCls}
                >
                  {industryIconOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </FieldGroup>
              <FieldGroup label="Sort order" hint="Lower = appears first." htmlFor="sort-order">
                <input
                  id="sort-order"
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
          disabled={saving}
          onClick={save}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground bg-blue hover:bg-blue-2 disabled:opacity-50 px-5 py-2.5 rounded-md transition-colors"
        >
          <FloppyDisk size={15} weight="bold" />
          {saving ? "Saving…" : "Save"}
        </button>
        <Link
          to="/admin/industries"
          className="inline-flex items-center text-[13px] font-medium text-slate border border-border rounded-md px-4 py-2.5 hover:text-foreground hover:border-white/25 transition-all"
        >
          Cancel
        </Link>
      </div>
    </div>
  );
};

export default AdminIndustryEditor;
