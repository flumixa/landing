import type { Lang } from "./i18n";

// Bump this when policy categories/processors change. All users see banner again.
export const CONSENT_VERSION = "2026-05-11";
export const CONSENT_STORAGE_KEY = "flumixa-consent";
export const CONSENT_COOKIE = "flumixa-consent";

export type ConsentRegime = "gdpr" | "ru" | "ccpa" | "default";

export type ConsentCategory = "necessary" | "functional" | "analytics" | "marketing";

export interface ConsentState {
  version: string;
  timestamp: number;
  necessary: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

const EU_EEA = new Set([
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU",
  "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // EEA non-EU
  "IS", "LI", "NO",
  // UK GDPR + PECR
  "GB", "UK",
  // Swiss FADP — close to GDPR
  "CH",
]);

export function regimeFor(country: string): ConsentRegime {
  if (!country) return "default";
  const cc = country.toUpperCase();
  if (EU_EEA.has(cc)) return "gdpr";
  if (cc === "RU") return "ru";
  if (cc === "US") return "ccpa";
  return "default";
}

export interface ConsentDict {
  bannerTitle: string;
  bannerMessageGdpr: string;
  bannerMessage: string; // ru regime
  bannerMessageCcpa: string;
  bannerMessageDefault: string;
  acceptAll: string;
  rejectAll: string;
  manage: string;
  save: string;
  footerLink: string;
  modalTitle: string;
  modalIntro: string;
  categoryNecessaryTitle: string;
  categoryNecessaryDesc: string;
  categoryFunctionalTitle: string;
  categoryFunctionalDesc: string;
  categoryAnalyticsTitle: string;
  categoryAnalyticsDesc: string;
  categoryMarketingTitle: string;
  categoryMarketingDesc: string;
  always: string;
}

export const CONSENT_DICT: Record<Lang, ConsentDict> = {
  en: {
    bannerTitle: "Cookies & privacy",
    bannerMessageGdpr:
      "We use cookies to remember your language and (optionally) measure how the page performs. Under the GDPR you control what runs: choose Necessary only, or Accept all. You can revisit this anytime via Cookie settings in the footer.",
    bannerMessage:
      "We use cookies. Under Russian law (152-FZ), persistent technical and analytics cookies count as personal data, so we ask for your consent first. Choose Necessary only, or Accept all. You can change this later in Cookie settings.",
    bannerMessageCcpa:
      "We use cookies — including analytics. You can opt out of non-essential cookies by choosing Necessary only, or accept all to help us improve the site. Revisit anytime from Cookie settings.",
    bannerMessageDefault:
      "We use cookies to keep your preferences and measure how the page performs. Choose Necessary only, or Accept all. You can revisit this in Cookie settings.",
    acceptAll: "Accept all",
    rejectAll: "Necessary only",
    manage: "Preferences",
    save: "Save choices",
    footerLink: "Cookie settings",
    modalTitle: "Cookie preferences",
    modalIntro:
      "Toggle each category. Necessary cookies are always on — without them the site can't work.",
    categoryNecessaryTitle: "Strictly necessary",
    categoryNecessaryDesc:
      "Language preference, region detection, security. Cannot be disabled.",
    categoryFunctionalTitle: "Functional",
    categoryFunctionalDesc:
      "Remembered UI choices and preferences. Off by default.",
    categoryAnalyticsTitle: "Analytics",
    categoryAnalyticsDesc:
      "Yandex Metrika — anonymous traffic and interaction statistics so we can improve the site.",
    categoryMarketingTitle: "Marketing",
    categoryMarketingDesc:
      "Not used right now. Reserved for future ad-attribution or retargeting; we'll ask again before enabling.",
    always: "Always on",
  },
  ru: {
    bannerTitle: "Cookies и приватность",
    bannerMessageGdpr:
      "Мы используем cookies, чтобы запомнить язык интерфейса и — если разрешите — собирать статистику посещений. По GDPR решение за вами: только необходимые или принять всё. Вернуться к выбору можно в любой момент через «Настройки cookie» внизу страницы.",
    bannerMessage:
      "Мы используем cookies. По 152-ФЗ и позиции Роскомнадзора долговременные технические и аналитические cookies относятся к персональным данным, поэтому спрашиваем согласие. Выберите «Только необходимые» или «Принять всё». Изменить выбор можно в разделе «Настройки cookie» внизу страницы.",
    bannerMessageCcpa:
      "Мы используем cookies, в том числе аналитические. Необязательные можно отключить кнопкой «Только необходимые» либо принять всё. Изменить выбор можно в разделе «Настройки cookie».",
    bannerMessageDefault:
      "Мы используем cookies, чтобы запоминать ваши настройки и понимать, как работает сайт. Выберите «Только необходимые» или «Принять всё». Изменить выбор можно в разделе «Настройки cookie».",
    acceptAll: "Принять всё",
    rejectAll: "Только необходимые",
    manage: "Настройки",
    save: "Сохранить выбор",
    footerLink: "Настройки cookie",
    modalTitle: "Настройки cookies",
    modalIntro:
      "Включайте и выключайте категории по своему усмотрению. Необходимые работают всегда — без них сайт не откроется.",
    categoryNecessaryTitle: "Строго необходимые",
    categoryNecessaryDesc:
      "Хранят выбранный язык, определяют регион и отвечают за безопасность. Отключить их нельзя.",
    categoryFunctionalTitle: "Функциональные",
    categoryFunctionalDesc:
      "Запоминают ваши настройки интерфейса. По умолчанию выключены.",
    categoryAnalyticsTitle: "Аналитика",
    categoryAnalyticsDesc:
      "Яндекс Метрика: обезличенная статистика посещений и действий на сайте — по ней мы понимаем, что стоит улучшить.",
    categoryMarketingTitle: "Маркетинг",
    categoryMarketingDesc:
      "Сейчас не используются. Оставлены на будущее — для оценки эффективности рекламы и ретаргетинга. Прежде чем включить, спросим согласие ещё раз.",
    always: "Всегда включено",
  },
};

export function defaultConsent(): ConsentState {
  return {
    version: CONSENT_VERSION,
    timestamp: Date.now(),
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  };
}

export function allConsent(): ConsentState {
  return {
    version: CONSENT_VERSION,
    timestamp: Date.now(),
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
  };
}

export function isCategoryAllowed(
  consent: ConsentState | null,
  category: ConsentCategory,
): boolean {
  if (category === "necessary") return true;
  if (!consent) return false;
  return consent[category] === true;
}
