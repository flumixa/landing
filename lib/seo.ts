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
  title: "Multi-Stream to YouTube, Twitch & Kick — Flumixa Media Server",
  titleShort: "Flumixa Media Server",
  description:
    "Free desktop app for macOS, Windows and Linux: RTMP ingest, video and audio mixing, local recording, scheduling and simultaneous streaming to YouTube, Twitch and Kick.",
  ogTitle: "Flumixa Media Server — multi-stream broadcasting on your machine",
  ogDescription:
    "Ingest RTMP from any encoder, mix video and audio, record locally, schedule broadcasts and stream to YouTube, Twitch and Kick at once. No cloud, no subscription.",
  ogImageAlt: "Flumixa Media Server — multi-stream broadcasting from macOS, Windows and Linux",
};

export const SEO_RU: Seo = {
  title: "Мультистриминг на YouTube, Twitch и Kick — Flumixa Media Server",
  titleShort: "Flumixa Media Server",
  description:
    "Бесплатная программа для macOS, Windows и Linux: приём RTMP, микшер видео и звука, запись эфира, расписание и одновременная трансляция на YouTube, Twitch и Kick.",
  ogTitle: "Flumixa Media Server — мультистриминг на вашем компьютере",
  ogDescription:
    "Принимайте RTMP с любого энкодера, сводите видео и звук, пишите эфир на диск и вещайте на YouTube, Twitch и Kick одновременно. Без облака и без подписки.",
  ogImageAlt: "Flumixa Media Server — мультистриминг с компьютера на macOS, Windows и Linux",
};

export const SEO: Record<Lang, Seo> = { en: SEO_EN, ru: SEO_RU };

export function seoFor(lang: Lang): Seo {
  return SEO[lang];
}

export const KEYWORDS_EN = [
  "multi-stream broadcasting",
  "multistreaming software",
  "stream to YouTube and Twitch at the same time",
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
  "одновременная трансляция на YouTube и Twitch",
  "стрим на несколько платформ",
  "RTMP сервер",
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
