import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FloppyDisk, ArrowLeft } from "@phosphor-icons/react";
import { getCareerById } from "@/lib/cms-api";
import { getSupabase } from "@/lib/supabase";
import { slugify } from "@/lib/slug";
import { FieldGroup, inputCls, textareaCls, SectionCard } from "./AdminUI";
import { toast } from "sonner";

const empty = {
  slug: "",
  title: "",
  department: "",
  location: "Lusaka, Zambia",
  employment_type: "Full-time",
  body: "",
  published: true,
};

const AdminCareerEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const isNew = id === "new";
  const sb = getSupabase();

  const { data: existing, isLoading } = useQuery({
    queryKey: ["admin", "career", id],
    queryFn: () => getCareerById(id!),
    enabled: Boolean(id) && !isNew,
  });

  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setForm({
        slug: existing.slug,
        title: existing.title,
        department: existing.department ?? "",
        location: existing.location ?? "Lusaka, Zambia",
        employment_type: existing.employment_type ?? "Full-time",
        body: existing.body,
        published: existing.published,
      });
    }
  }, [existing]);

  const save = async () => {
    if (!sb) { toast.error("Supabase is not configured."); return; }
    if (!form.title.trim() || !form.body.trim()) { toast.error("Title and body are required."); return; }
    const slug = form.slug.trim() || slugify(form.title);
    setSaving(true);
    try {
      if (isNew) {
        const { error } = await sb.from("career_positions").insert({
          slug, title: form.title.trim(), department: form.department.trim() || null,
          location: form.location.trim() || null, employment_type: form.employment_type.trim() || null,
          body: form.body.trim(), published: form.published,
        });
        if (error) throw error;
        toast.success("Role created");
      } else {
        const { error } = await sb.from("career_positions").update({
          slug, title: form.title.trim(), department: form.department.trim() || null,
          location: form.location.trim() || null, employment_type: form.employment_type.trim() || null,
          body: form.body.trim(), published: form.published,
        }).eq("id", id!);
        if (error) throw error;
        toast.success("Saved");
      }
      await qc.invalidateQueries({ queryKey: ["admin", "careers"] });
      await qc.invalidateQueries({ queryKey: ["careers"] });
      navigate("/admin/careers");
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
          to="/admin/careers"
          className="inline-flex items-center gap-1.5 text-[12px] text-slate hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft size={12} weight="bold" />
          All roles
        </Link>
        <h1 className="font-head text-[26px] font-bold text-foreground">
          {isNew ? "New role" : "Edit role"}
        </h1>
      </div>

      <div className="space-y-4">
        {/* Core details */}
        <SectionCard>
          <div className="space-y-5">
            <FieldGroup label="Job title" htmlFor="title">
              <input
                id="title"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className={inputCls}
                placeholder="e.g. Senior Software Engineer"
              />
            </FieldGroup>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldGroup label="Department" htmlFor="dept">
                <input
                  id="dept"
                  value={form.department}
                  onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
                  className={inputCls}
                  placeholder="Engineering"
                />
              </FieldGroup>
              <FieldGroup label="Location" htmlFor="loc">
                <input
                  id="loc"
                  value={form.location}
                  onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  className={inputCls}
                  placeholder="Lusaka, Zambia"
                />
              </FieldGroup>
            </div>

            <FieldGroup label="Employment type" htmlFor="etype">
              <select
                id="etype"
                value={form.employment_type}
                onChange={(e) => setForm((f) => ({ ...f, employment_type: e.target.value }))}
                className={inputCls}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Freelance">Freelance</option>
              </select>
            </FieldGroup>
          </div>
        </SectionCard>

        {/* Description */}
        <SectionCard>
          <FieldGroup label="Job description" hint="Paragraphs separated by blank lines." htmlFor="body">
            <textarea
              id="body"
              rows={14}
              value={form.body}
              onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
              className={`${textareaCls} font-mono text-[12.5px]`}
              placeholder="Responsibilities, requirements, and about the role…"
            />
          </FieldGroup>
        </SectionCard>

        {/* Metadata */}
        <SectionCard>
          <h2 className="font-head font-semibold text-[13px] text-foreground/70 uppercase tracking-wider mb-4">
            Metadata
          </h2>
          <div className="space-y-4">
            <FieldGroup label="Slug" hint="Auto-generated from title if blank." htmlFor="slug">
              <input
                id="slug"
                value={form.slug}
                placeholder={form.title ? slugify(form.title) : "auto-from-title"}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                className={`${inputCls} font-mono text-[12.5px]`}
              />
            </FieldGroup>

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
          to="/admin/careers"
          className="inline-flex items-center text-[13px] font-medium text-slate border border-border rounded-md px-4 py-2.5 hover:text-foreground hover:border-white/25 transition-all"
        >
          Cancel
        </Link>
      </div>
    </div>
  );
};

export default AdminCareerEditor;
