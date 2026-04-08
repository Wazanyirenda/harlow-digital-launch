import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FloppyDisk, ArrowLeft } from "@phosphor-icons/react";
import { getNewsPostById } from "@/lib/cms-api";
import { getSupabase } from "@/lib/supabase";
import { slugify } from "@/lib/slug";
import { FieldGroup, inputCls, textareaCls, SectionCard } from "./AdminUI";
import { CoverImageField } from "./CoverImageField";
import { toast } from "sonner";

const empty = {
  slug: "",
  title: "",
  excerpt: "",
  body: "",
  category: "News",
  published: true,
  cover_image_url: "",
};

const AdminNewsEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const isNew = id === "new";
  const sb = getSupabase();

  const { data: existing, isLoading } = useQuery({
    queryKey: ["admin", "news", id],
    queryFn: () => getNewsPostById(id!),
    enabled: Boolean(id) && !isNew,
  });

  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setForm({
        slug: existing.slug,
        title: existing.title,
        excerpt: existing.excerpt ?? "",
        body: existing.body,
        category: existing.category ?? "News",
        published: existing.published,
        cover_image_url: existing.cover_image_url ?? "",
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
        const { error } = await sb.from("news_posts").insert({
          slug, title: form.title.trim(), excerpt: form.excerpt.trim() || null,
          body: form.body.trim(), category: form.category.trim() || "News",
          published: form.published, published_at: new Date().toISOString(),
          cover_image_url: form.cover_image_url.trim() || null,
        });
        if (error) throw error;
        toast.success("Article created");
      } else {
        const { error } = await sb.from("news_posts").update({
          slug, title: form.title.trim(), excerpt: form.excerpt.trim() || null,
          body: form.body.trim(), category: form.category.trim() || "News",
          published: form.published,
          cover_image_url: form.cover_image_url.trim() || null,
        }).eq("id", id!);
        if (error) throw error;
        toast.success("Saved");
      }
      await qc.invalidateQueries({ queryKey: ["admin", "news"] });
      await qc.invalidateQueries({ queryKey: ["news"] });
      navigate("/admin/news");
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
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/admin/news"
          className="inline-flex items-center gap-1.5 text-[12px] text-slate hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft size={12} weight="bold" />
          All news
        </Link>
        <h1 className="font-head text-[26px] font-bold text-foreground">
          {isNew ? "New article" : "Edit article"}
        </h1>
      </div>

      <div className="space-y-4">
        {/* Main content card */}
        <SectionCard>
          <div className="space-y-5">
            <FieldGroup label="Title" htmlFor="title">
              <input
                id="title"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className={inputCls}
                placeholder="Article title"
              />
            </FieldGroup>

            <FieldGroup label="Excerpt" hint="Short summary shown in listing pages." htmlFor="excerpt">
              <textarea
                id="excerpt"
                rows={2}
                value={form.excerpt}
                onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
                className={textareaCls}
                placeholder="One or two sentence summary…"
              />
            </FieldGroup>

            <CoverImageField
              folder="news"
              value={form.cover_image_url}
              onChange={(cover_image_url) => setForm((f) => ({ ...f, cover_image_url }))}
              disabled={saving}
            />

            <FieldGroup label="Body" hint="Paragraphs separated by blank lines." htmlFor="body">
              <textarea
                id="body"
                rows={16}
                value={form.body}
                onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
                className={`${textareaCls} font-mono text-[12.5px]`}
                placeholder="Article body…"
              />
            </FieldGroup>
          </div>
        </SectionCard>

        {/* Metadata card */}
        <SectionCard>
          <h2 className="font-head font-semibold text-[13px] text-foreground/70 uppercase tracking-wider mb-4">
            Metadata
          </h2>
          <div className="space-y-4">
            <FieldGroup
              label="Slug"
              hint="URL identifier — auto-generated from title if left blank."
              htmlFor="slug"
            >
              <input
                id="slug"
                value={form.slug}
                placeholder={form.title ? slugify(form.title) : "auto-from-title"}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                className={`${inputCls} font-mono text-[12.5px]`}
              />
            </FieldGroup>

            <FieldGroup label="Category" htmlFor="category">
              <input
                id="category"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className={inputCls}
                placeholder="News"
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

      {/* Footer actions */}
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
          to="/admin/news"
          className="inline-flex items-center text-[13px] font-medium text-slate border border-border rounded-md px-4 py-2.5 hover:text-foreground hover:border-white/25 transition-all"
        >
          Cancel
        </Link>
      </div>
    </div>
  );
};

export default AdminNewsEditor;
