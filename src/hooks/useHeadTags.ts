import { useEffect } from "react";

/**
 * Sets document title and head tags directly.
 *
 * This replaces react-helmet-async, which never worked in this app's
 * production builds: its code is present in the bundle but nothing is ever
 * flushed to the DOM, so every built page served index.html's static title
 * with no canonical and no JSON-LD. The live site shows the same symptom, so
 * it predates the current work. Rather than keep chasing it, this does the
 * one job that was needed, with no dependency and identical behaviour in dev
 * and production.
 *
 * Every tag written here carries `data-head-managed`, so switching routes
 * removes the previous page's tags instead of stacking them up.
 */

const MARK = "data-head-managed";

export interface HeadTags {
  title?: string;
  description?: string;
  canonical?: string;
  robots?: string;
  meta?: { name?: string; property?: string; content: string }[];
  /** Serialised JSON-LD, injected as a script tag */
  jsonLd?: string;
}

function clearManaged() {
  document.querySelectorAll(`[${MARK}]`).forEach((el) => el.remove());
}

function addMeta(attr: "name" | "property", key: string, content: string) {
  // index.html ships defaults for several of these. Update the existing tag in
  // place rather than appending a second one — a page with two description
  // tags is worse than one, and crawlers pick unpredictably between them.
  const existing = document.querySelector(`meta[${attr}="${key}"]:not([${MARK}])`);
  if (existing) {
    existing.setAttribute("content", content);
    return;
  }

  const el = document.createElement("meta");
  el.setAttribute(attr, key);
  el.setAttribute("content", content);
  el.setAttribute(MARK, "");
  document.head.appendChild(el);
}

export function useHeadTags(tags: HeadTags) {
  const { title, description, canonical, robots, meta, jsonLd } = tags;
  const metaKey = JSON.stringify(meta ?? []);

  useEffect(() => {
    clearManaged();

    if (title) document.title = title;

    if (description) addMeta("name", "description", description);
    if (robots) addMeta("name", "robots", robots);

    if (canonical) {
      document
        .querySelectorAll(`link[rel="canonical"]:not([${MARK}])`)
        .forEach((el) => el.remove());
      const link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      link.setAttribute("href", canonical);
      link.setAttribute(MARK, "");
      document.head.appendChild(link);
    }

    (meta ?? []).forEach((m) => {
      if (m.property) addMeta("property", m.property, m.content);
      else if (m.name) addMeta("name", m.name, m.content);
    });

    if (jsonLd) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = jsonLd;
      script.setAttribute(MARK, "");
      document.head.appendChild(script);
    }

    return clearManaged;
  }, [title, description, canonical, robots, metaKey, jsonLd]);
}
