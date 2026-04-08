import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FloppyDisk, ArrowLeft } from "@phosphor-icons/react";
import { getClientStoryById } from "@/lib/cms-api";
import { getSupabase } from "@/lib/supabase";
import { FieldGroup, inputCls, textareaCls, SectionCard } from "./AdminUI";
import { CoverImageField } from "./CoverImageField";
import { toast } from "sonner";

const empty = {
  tag: "",
  title: "",
  description: "",
  image_url: "",
  gradient_preset: "navy",
  sort_order: 0,
  published: true,
  read_more_path: "",
};

const GRADIENT_OPTIONS = [
  { value: "navy", label: "Navy blue" },
  { value: "forest", label: "Forest green" },
  { value: "violet", label: "Violet" },
];

const AdminClientStoryEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const isNew = id === "new";
  const sb = getSupabase();

  const { data: existing, isLoading } = useQuery({
    queryKey: ["admin", "client-story", id],
    queryFn: () => getClientStoryById(id!),
    enabled: Boolean(id) && !isNew,
  });

  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setForm({
        tag: existing.tag,
        title: existing.title,
        description: existing.description,
        image_url: existing.image_url ?? "",
        gradient_preset: existing.gradient_preset,
        sort_order: existing.sort_order,
        published: existing.published,
        read_more_path: existing.read_more_path ?? "",
      });
    }
  }, [existing]);

  const save = async () => {
    if (!sb) {
      toast.error("Supabase is not configured.");
      return;
    }
    if (!form.title.trim() || !form.description.trim()) {
      toast.error("Title and description are required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        tag: form.tag.trim() || "Story",
        title: form.title.trim(),
        description: form.description.trim(),
        image_url: form.image_url.trim() || null,
        gradient_preset: form.gradient_preset,
        sort_order: form.sort_order,
        published: form.published,
        read_more_path: form.read_more_path.trim() || null,
      };
      if (isNew) {
        const { error } = await sb.from("client_stories").insert(payload);
        if (error) throw error;
        toast.success("Story created");
      } else {
        const { error } = await sb.from("client_stories").update(payload).eq("id", id!);
        if (error) throw error;
        toast.success("Saved");
      }
      await qc.invalidateQueries({ queryKey: ["admin", "client-stories"] });
      await qc.invalidateQueries({ queryKey: ["client-stories"] });
      navigate("/admin/client-stories");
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
          to="/admin/client-stories"
          className="inline-flex items-center gap-2 text-[13px] text-slate hover:text-foreground mb-4"
        >
          <ArrowLeft size={16} />
          Back to client stories
        </Link>
        <h1 className="font-head text-[26px] font-bold text-foreground">
          {isNew ? "New client story" : "Edit client story"}
        </h1>
      </div>

      <SectionCard title="Content">
        <FieldGroup label="Tag (upper label)">
          <input
            className={inputCls}
            value={form.tag}
            onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
            placeholder="e.g. Digital Transformation"
          />
        </FieldGroup>
        <FieldGroup label="Title">
          <input
            className={inputCls}
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          />
        </FieldGroup>
        <FieldGroup label="Description">
          <textarea
            className={textareaCls}
            rows={4}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
        </FieldGroup>
        <FieldGroup label="Read more link (optional)">
          <input
            className={inputCls}
            value={form.read_more_path}
            onChange={(e) => setForm((f) => ({ ...f, read_more_path: e.target.value }))}
            placeholder="/insights/your-slug or https://…"
          />
        </FieldGroup>
      </SectionCard>

      <SectionCard title="Appearance" className="mt-6">
        <CoverImageField
          label="Background image"
          hint="Paste an image URL or upload. Shown full-bleed behind the slide text. If empty, only the gradient below is used."
          folder="client-stories"
          value={form.image_url}
          onChange={(url) => setForm((f) => ({ ...f, image_url: url }))}
        />
        <div className="mt-4">
        <FieldGroup label="Gradient (when no image, or under transparent areas)">
          <select
            className={inputCls}
            value={form.gradient_preset}
            onChange={(e) => setForm((f) => ({ ...f, gradient_preset: e.target.value }))}
          >
            {GRADIENT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </FieldGroup>
        </div>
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
        <Link to="/admin/client-stories" className="text-[13px] text-slate hover:text-foreground py-2.5">
          Cancel
        </Link>
      </div>
    </div>
  );
};

export default AdminClientStoryEditor;
