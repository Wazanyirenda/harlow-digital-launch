import { useState } from "react";
import { UploadSimple } from "@phosphor-icons/react";
import { getSupabase } from "@/lib/supabase";
import { uploadCmsCoverImage } from "@/lib/cms-upload";
import { FieldGroup, inputCls } from "./AdminUI";
import { toast } from "sonner";

type Props = {
  value: string;
  onChange: (url: string) => void;
  folder: "news" | "highlights" | "services" | "industries" | "client-stories";
  disabled?: boolean;
  /** Defaults to "Cover image" */
  label?: string;
  hint?: string;
};

/** Cover image: paste any https image URL, or upload to Supabase Storage. */
export function CoverImageField({ value, onChange, folder, disabled, label, hint }: Props) {
  const sb = getSupabase();
  const [uploading, setUploading] = useState(false);

  const onFile = async (file: File) => {
    if (!sb) {
      toast.error("Supabase is not configured.");
      return;
    }
    setUploading(true);
    try {
      const url = await uploadCmsCoverImage(sb, folder, file);
      onChange(url);
      toast.success("Image uploaded");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <FieldGroup
      label={label ?? "Cover image"}
      hint={
        hint ??
        "Paste an image URL (https), or upload PNG / JPG / WebP / SVG. Used in listings and at the top of the article."
      }
      htmlFor="cover-image-url"
    >
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <label className="inline-flex items-center gap-2 text-[13px] font-medium text-foreground bg-white/5 border border-border hover:border-white/25 px-4 py-2 rounded-md cursor-pointer transition-colors">
          <UploadSimple size={14} />
          {uploading ? "Uploading…" : "Upload image"}
          <input
            type="file"
            accept="image/png,image/svg+xml,image/webp,image/jpeg,image/gif"
            className="hidden"
            disabled={disabled || uploading}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void onFile(file);
              e.currentTarget.value = "";
            }}
          />
        </label>
        {value.trim() && (
          <button
            type="button"
            disabled={disabled}
            className="text-[12px] text-slate hover:text-rose-300 transition-colors"
            onClick={() => onChange("")}
          >
            Clear image
          </button>
        )}
      </div>
      <input
        id="cover-image-url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} font-mono text-[12.5px]`}
        placeholder="https://images.example.com/photo.jpg"
        disabled={disabled}
      />
      {value.trim() && (
        <div className="mt-3 rounded border border-border overflow-hidden bg-white/5 max-w-md">
          <img
            src={value.trim()}
            alt="Cover preview"
            className="w-full max-h-48 object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      )}
    </FieldGroup>
  );
}
