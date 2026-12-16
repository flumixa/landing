import type { Lang } from "./i18n";

export const SITE = {
  url: "https://flumixa.com",
  name: "Flumixa Media Server",
  shortName: "Flumixa",
  author: "Alexander Sharapov",
  authorRu: "Александр Шарапов",
  twitter: "@flumixa",
  repo: "https://github.com/flumixa/fms",
  locale: "en_US",
  altLocale: "ru_RU",
};

export interface Seo {
  title: string;
  titleShort: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
}

export const SEO_EN: Seo = {
  title: "Multistream to YouTube, Twitch, Kick, and More — Flumixa Media Server",
  titleShort: "Flumixa Media Server",
  description:
    "Stream simultaneously to YouTube, Twitch, Kick, and other RTMP destinations. Mix, record, and schedule broadcasts for free on macOS, Windows, and Linux.",
  ogTitle: "Flumixa Media Server — multistreaming from your computer",
  ogDescription:
    "Mix video and audio, record locally, and go live on YouTube, Twitch, Kick, and other RTMP platforms at once. No cloud service or subscription required.",
  ogImageAlt: "Flumixa Media Server — multistreaming and recording on macOS, Windows, and Linux",
};

export const SEO_RU: Seo = {
  title: "Мультистриминг на YouTube, Twitch, Kick и другие площадки — Flumixa Media Server",
  titleShort: "Flumixa Media Server",
  description:
    "Вещайте одновременно на YouTube, Twitch, Kick и других площадках по RTMP. Сводите видео и звук, планируйте и записывайте эфиры на macOS, Windows и Linux.",
  ogTitle: "Flumixa Media Server — мультистриминг на вашем компьютере",
  ogDescription:
    "Сводите видео и звук, записывайте эфир на диск и вещайте одновременно на YouTube, Twitch, Kick и других площадках с поддержкой RTMP. Без облачных сервисов и подписки.",
  ogImageAlt: "Flumixa Media Server — мультистриминг и запись эфира на macOS, Windows и Linux",
};

export const SEO: Record<Lang, Seo> = { en: SEO_EN, ru: SEO_RU };

export function seoFor(lang: Lang): Seo {
  return SEO[lang];
}

export const KEYWORDS_EN = [
  "multi-stream broadcasting",
  "multistreaming software",
  "stream to YouTube, Twitch, Kick, and other RTMP platforms at once",
  "stream to multiple platforms",
  "multi-destination streaming",
  "RTMP server",
  "RTMP media server",
  "RTMP ingest",
  "live streaming software",
  "broadcast software",
  "OBS alternative",
  "Restream alternative",
  "video and audio mixer",
  "record live stream to MP4",
  "stream scheduler",
  "LAN preview over HLS",
  "macOS streaming app",
  "Windows streaming software",
  "Linux streaming app",
  "free streaming software",
  "Kick streaming software",
];

export const KEYWORDS_RU = [
  "мультистриминг",
  "программа для стрима",
  "программа для трансляций",
  "трансляция на несколько площадок",
  "одновременная трансляция на YouTube, Twitch, Kick и другие площадки по RTMP",
  "стрим на несколько платформ",
  "RTMP-сервер",
  "медиасервер RTMP",
  "приём RTMP",
  "альтернатива OBS",
  "альтернатива Restream",
  "микшер видео и звука",
  "запись стрима в MP4",
  "планировщик трансляций",
  "просмотр эфира по локальной сети",
  "стриминг на macOS",
  "программа для стрима на Windows",
  "стриминг на Linux",
  "бесплатная программа для стрима",
  "трансляция на Kick",
];

export const KEYWORDS: Record<Lang, string[]> = { en: KEYWORDS_EN, ru: KEYWORDS_RU };

/** Paths that serve a single, pinned language. `/` negotiates the language per visitor. */
export const LANG_PATH: Record<Lang, string> = { en: "/en", ru: "/ru" };

/**
 * hreflang map shared by every page: the two pinned URLs plus `/` as x-default,
 * which is what Google expects from a language-negotiating entry page.
 */
export const HREFLANG = {
  "en-US": LANG_PATH.en,
  "ru-RU": LANG_PATH.ru,
  "x-default": "/",
} as const;
