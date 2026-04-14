function esc(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function mapTypeToTable(type) {
  if (type === "news") return { table: "news_posts", kind: "article" };
  if (type === "whitepapers") return { table: "whitepapers", kind: "article" };
  return { table: "insight_posts", kind: "article" };
}

function getSiteOrigin(req) {
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers.host || "harlow-digital.vercel.app";
  return `${proto}://${host}`;
}

export default async function handler(req, res) {
  const { type = "insights", slug = "", path = "/" } = req.query || {};
  const { table, kind } = mapTypeToTable(String(type));

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnon = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  const siteOrigin = getSiteOrigin(req);
  const canonical = `${siteOrigin}${path}`;
  const fallbackImage = `${siteOrigin}/logo-black-preview.png?v=1`;

  let title = "Harlow Digital";
  let description = "Technology insights, research, and updates from Harlow Digital.";
  let image = fallbackImage;

  if (supabaseUrl && supabaseAnon && slug) {
    try {
      const endpoint = new URL(`${supabaseUrl}/rest/v1/${table}`);
      endpoint.searchParams.set("slug", `eq.${String(slug)}`);
      endpoint.searchParams.set("published", "eq.true");
      endpoint.searchParams.set("select", "title,excerpt,summary,body,cover_image_url");
      endpoint.searchParams.set("limit", "1");

      const r = await fetch(endpoint.toString(), {
        headers: {
          apikey: supabaseAnon,
          Authorization: `Bearer ${supabaseAnon}`,
        },
      });
      if (r.ok) {
        const rows = await r.json();
        if (Array.isArray(rows) && rows[0]) {
          const row = rows[0];
          title = row.title || title;
          description = row.excerpt || row.summary || row.body?.slice(0, 180) || description;
          if (row.cover_image_url) image = String(row.cover_image_url);
        }
      }
    } catch {
      // Fallback metadata is used when lookup fails.
    }
  }

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${esc(title)} — Harlow Digital</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${esc(canonical)}" />
    <meta property="og:type" content="${esc(kind)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${esc(canonical)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:secure_url" content="${esc(image)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(image)}" />
  </head>
  <body>
    <p>${esc(title)}</p>
  </body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300");
  return res.status(200).send(html);
}
