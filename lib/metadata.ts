import type { Metadata } from "next";
import type { Lang } from "./i18n";
import { HREFLANG, KEYWORDS, SITE, seoFor } from "./seo";

/**
 * Metadata for one language served at one canonical path.
 * `/` negotiates the language and stays x-default; `/en` and `/ru` are the pinned versions.
 *
 * OG and Twitter images are left to the file conventions (`opengraph-image.tsx`,
 * `twitter-image.tsx`), so each segment picks up the card written in its own language.
 */
export function buildMetadata(lang: Lang, canonical: string): Metadata {
  const seo = seoFor(lang);
  const ogLocale = lang === "ru" ? "ru_RU" : "en_US";
  const altLocale = lang === "ru" ? "en_US" : "ru_RU";

  return {
    metadataBase: new URL(SITE.url),
    // `absolute` keeps the pinned pages from inheriting the layout's title template.
    title: canonical === "/" ? { default: seo.title, template: `%s — ${SITE.name}` } : { absolute: seo.title },
    description: seo.description,
    keywords: KEYWORDS[lang],
    authors: [{ name: SITE.author, url: SITE.url }],
    creator: SITE.author,
    publisher: SITE.author,
    applicationName: SITE.name,
    category: "technology",
    classification: "Live streaming software",
    referrer: "origin-when-cross-origin",
    formatDetection: { email: false, address: false, telephone: false },
    alternates: {
      canonical,
      languages: HREFLANG,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: SITE.name,
      title: seo.ogTitle,
      description: seo.ogDescription,
      locale: ogLocale,
      alternateLocale: [altLocale],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle,
      description: seo.ogDescription,
      creator: SITE.twitter,
      site: SITE.twitter,
    },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    manifest: "/manifest.webmanifest",
    appleWebApp: {
      capable: true,
      title: SITE.shortName,
      statusBarStyle: "default",
    },
  };
}
