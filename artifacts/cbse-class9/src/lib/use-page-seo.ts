import { useEffect } from "react";
import {
  canonicalUrl,
  getBreadcrumbSchema,
  SITE_NAME,
  SOCIAL_IMAGE_URL,
  type PageSeo,
} from "@/lib/seo-data";

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function setCanonical(url: string) {
  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}

function setBreadcrumbSchema(page: PageSeo) {
  const schema = getBreadcrumbSchema(page.breadcrumbs ?? []);
  const existing = document.getElementById(
    "page-breadcrumb-schema",
  ) as HTMLScriptElement | null;
  if (!schema) {
    existing?.remove();
    return;
  }

  const script = existing ?? document.createElement("script");
  script.id = "page-breadcrumb-schema";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  if (!existing) document.head.appendChild(script);
}

export function usePageSeo(page: PageSeo) {
  const breadcrumbs = JSON.stringify(page.breadcrumbs ?? []);

  useEffect(() => {
    const url = canonicalUrl(page.path);
    document.title = page.title;
    setMeta("name", "description", page.description);
    setMeta("name", "robots", page.robots ?? "index, follow");
    setCanonical(url);

    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:locale", "en_IN");
    setMeta("property", "og:image", SOCIAL_IMAGE_URL);
    setMeta("property", "og:image:alt", "StudyMate Class 9");

    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);
    setMeta("name", "twitter:image", SOCIAL_IMAGE_URL);
    setMeta("name", "twitter:image:alt", "StudyMate Class 9");

    setBreadcrumbSchema(page);
  }, [page.title, page.description, page.path, page.robots, breadcrumbs]);
}
