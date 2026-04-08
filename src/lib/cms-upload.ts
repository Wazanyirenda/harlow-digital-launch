import type { SupabaseClient } from "@supabase/supabase-js";

export const CMS_IMAGES_BUCKET = "cms-images";

const ALLOWED_EXT = new Set(["png", "jpg", "jpeg", "webp", "gif", "svg"]);

/** Upload a cover image to public `cms-images` storage; returns public URL. */
export async function uploadCmsCoverImage(
  sb: SupabaseClient,
  folder: "news" | "highlights" | "services" | "industries" | "client-stories",
  file: File
): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  if (!ALLOWED_EXT.has(ext)) {
    throw new Error(`Unsupported file type. Use: ${[...ALLOWED_EXT].join(", ")}`);
  }
  const safe = file.name.toLowerCase().replace(/[^a-z0-9.\-_]/g, "-");
  const path = `${folder}/${Date.now()}-${safe}`;
  const { error } = await sb.storage.from(CMS_IMAGES_BUCKET).upload(path, file, {
    upsert: true,
    contentType: file.type || `image/${ext === "jpg" ? "jpeg" : ext}`,
  });
  if (error) throw error;
  const { data } = sb.storage.from(CMS_IMAGES_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
