import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FloppyDisk, ArrowLeft } from "@phosphor-icons/react";
import { getInsightById } from "@/lib/cms-api";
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
  category: "Insights",
  sort_order: 0,
  published: true,
  cover_image_url: "",
};

const AdminInsightEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const isNew = id === "new";
  const sb = getSupabase();

  const { data: existing, isLoading } = useQuery({
    queryKey: ["admin", "insight", id],
    queryFn: () => getInsightById(id!),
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
        category: existing.category ?? "Insights",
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
    if (!form.title.trim() || !form.body.trim()) {
      toast.error("Title and body are required.");
      return;
    }
    const slug = form.slug.trim() || slugify(form.title);
    setSaving(true);
    try {
      const now = new Date().toISOString();
      if (isNew) {
        const { error } = await sb.from("insight_posts").insert({
          slug,
          title: form.title.trim(),
          excerpt: form.excerpt.trim() || null,
          body: form.body.trim(),
          category: form.category.trim() || "Insights",
          sort_order: form.sort_order,
          published: form.published,
          published_at: form.published ? now : null,
          cover_image_url: form.cover_image_url.trim() || null,
        });
        if (error) throw error;
        toast.success("Insight created");
      } else {
        const { error } = await sb
          .from("insight_posts")
          .update({
            slug,
            title: form.title.trim(),
            excerpt: form.excerpt.trim() || null,
            body: form.body.trim(),
            category: form.category.trim() || "Insights",
            sort_order: form.sort_order,
            published: form.published,
            cover_image_url: form.cover_image_url.trim() || null,
          })
          .eq("id", id!);
        if (error) throw error;
        toast.success("Saved");
      }
      await qc.invalidateQueries({ queryKey: ["admin", "insights"] });
      await qc.invalidateQueries({ queryKey: ["insights"] });
      navigate("/admin/insights");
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
          to="/admin/insights"
          className="inline-flex items-center gap-2 text-[13px] text-slate hover:text-foreground mb-4"
        >
          <ArrowLeft size={16} />
          Back to insights
        </Link>
        <h1 className="font-head text-[26px] font-bold text-foreground">
          {isNew ? "New insight" : "Edit insight"}
        </h1>
      </div>

      <SectionCard title="Basics">
        <FieldGroup label="Title">
          <input
            className={inputCls}
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="Article title"
          />
        </FieldGroup>
        <FieldGroup label="Slug">
          <input
            className={inputCls}
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            placeholder="url-friendly-slug"
          />
        </FieldGroup>
        <FieldGroup label="Category">
          <input
            className={inputCls}
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          />
        </FieldGroup>
        <FieldGroup label="Sort order">
          <input
            type="number"
            className={inputCls}
            value={form.sort_order}
            onChange={(e) => setForm((f) => ({ ...f, sort_order: Number(e.target.value) || 0 }))}
          />
        </FieldGroup>
        <label className="flex items-center gap-2 text-[13px] text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
          />
          Published
        </label>
      </SectionCard>

      <SectionCard title="Cover image" className="mt-6">
        <CoverImageField
          bucket="cms-images"
          value={form.cover_image_url}
          onChange={(url) => setForm((f) => ({ ...f, cover_image_url: url }))}
        />
      </SectionCard>

      <SectionCard title="Excerpt" className="mt-6">
        <textarea
          className={textareaCls}
          rows={3}
          value={form.excerpt}
          onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
          placeholder="Short summary for cards and SEO"
        />
      </SectionCard>

      <SectionCard title="Body" className="mt-6">
        <textarea
          className={textareaCls}
          rows={14}
          value={form.body}
          onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
          placeholder="Full article (paragraphs separated by blank lines)"
        />
      </SectionCard>

      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground bg-blue hover:bg-blue-2 px-5 py-2.5 rounded-md transition-colors disabled:opacity-50"
        >
          <FloppyDisk size={16} weight="bold" />
          {saving ? "Saving…" : "Save"}
        </button>
        <Link to="/admin/insights" className="text-[13px] text-slate hover:text-foreground py-2.5">
          Cancel
        </Link>
      </div>
    </div>
  );
};

export default AdminInsightEditor;
