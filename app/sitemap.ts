import type { MetadataRoute } from "next";
import { HREFLANG, LANG_PATH, SITE } from "@/lib/seo";

const abs = (path: string) => new URL(path, SITE.url).toString();

const LANGUAGES = Object.fromEntries(
  Object.entries(HREFLANG).map(([tag, path]) => [tag, abs(path)]),
);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  // Only real URLs belong here — in-page anchors are not separate documents.
  return ["/", LANG_PATH.en, LANG_PATH.ru].map((path) => ({
    url: abs(path),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.9,
    alternates: { languages: LANGUAGES },
  }));
}
