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
  cancel: string;
  close: string;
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
    bannerTitle: "Cookies and privacy",
    bannerMessageGdpr:
      "We use cookies to remember your language and, with your permission, to measure site usage. Under the GDPR, you choose which optional cookies to allow. You can change your choice anytime in Cookie settings at the bottom of the page.",
    bannerMessage:
      "We ask for your consent because Russian law (152-FZ) treats persistent technical and analytics cookies as personal data. Select “Necessary only” or “Accept all” below. You can change your choice in Cookie settings at the bottom of the page.",
    bannerMessageCcpa:
      "We use cookies, including analytics cookies. Select “Necessary only” to opt out of optional cookies or “Accept all” to help us improve the site. You can change your choice anytime in Cookie settings.",
    bannerMessageDefault:
      "We use cookies to remember your preferences and, with your permission, to measure site usage. You can change your choice anytime in Cookie settings at the bottom of the page.",
    acceptAll: "Accept all",
    rejectAll: "Necessary only",
    manage: "Settings",
    cancel: "Cancel",
    close: "Close",
    save: "Save choices",
    footerLink: "Cookie settings",
    modalTitle: "Cookie settings",
    modalIntro:
      "Choose which cookies to allow. Necessary cookies are always on.",
    categoryNecessaryTitle: "Strictly necessary",
    categoryNecessaryDesc:
      "These cookies remember your language and region and help keep the site secure.",
    categoryFunctionalTitle: "Functional",
    categoryFunctionalDesc:
      "These cookies remember your interface preferences. They’re off by default.",
    categoryAnalyticsTitle: "Analytics",
    categoryAnalyticsDesc:
      "Yandex Metrika collects anonymous statistics about visits and interactions to help us improve the site.",
    categoryMarketingTitle: "Marketing",
    categoryMarketingDesc:
      "We don’t use marketing cookies yet. We’ll ask for your consent again before using them to measure ad performance or for retargeting.",
    always: "Always on",
  },
  ru: {
    bannerTitle: "Файлы cookie и конфиденциальность",
    bannerMessageGdpr:
      "Мы используем файлы cookie, чтобы запомнить язык сайта. Статистику посещений собираем с вашего согласия. Согласно GDPR, вы сами решаете, какие необязательные файлы cookie разрешить. Изменить выбор можно в разделе «Настройки cookie» внизу страницы.",
    bannerMessage:
      "Мы запрашиваем ваше согласие, поскольку по закону № 152-ФЗ и разъяснениям Роскомнадзора постоянные технические и аналитические файлы cookie относятся к персональным данным. Выберите «Только необходимые» или «Принять всё». Изменить выбор можно в разделе «Настройки cookie» внизу страницы.",
    bannerMessageCcpa:
      "Мы используем файлы cookie, в том числе для аналитики. Чтобы отключить необязательные файлы cookie, нажмите «Только необходимые». Если хотите помочь нам улучшить сайт, нажмите «Принять всё». Изменить выбор можно в разделе «Настройки cookie».",
    bannerMessageDefault:
      "Мы используем файлы cookie, чтобы запомнить ваши настройки. С вашего согласия мы также собираем статистику посещений. Изменить выбор можно в разделе «Настройки cookie» внизу страницы.",
    acceptAll: "Принять всё",
    rejectAll: "Только необходимые",
    manage: "Настройки",
    cancel: "Отмена",
    close: "Закрыть",
    save: "Сохранить выбор",
    footerLink: "Настройки cookie",
    modalTitle: "Настройки cookie",
    modalIntro:
      "Выберите, какие файлы cookie разрешить. Необходимые файлы cookie всегда включены.",
    categoryNecessaryTitle: "Строго необходимые",
    categoryNecessaryDesc:
      "Сохраняют выбранный язык и регион, помогают защитить сайт.",
    categoryFunctionalTitle: "Функциональные",
    categoryFunctionalDesc:
      "Запоминают ваши настройки интерфейса. По умолчанию выключены.",
    categoryAnalyticsTitle: "Аналитические",
    categoryAnalyticsDesc:
      "Яндекс Метрика собирает обезличенную статистику посещений и действий на сайте. Эти данные помогают нам улучшать сайт.",
    categoryMarketingTitle: "Маркетинговые",
    categoryMarketingDesc:
      "Сейчас мы их не используем. Для оценки эффективности рекламы или ретаргетинга мы отдельно запросим ваше согласие.",
    always: "Всегда включены",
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
