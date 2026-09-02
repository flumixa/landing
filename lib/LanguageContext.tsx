"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DICT, type Dict, type Lang } from "./i18n";
import { LANG_PATH, seoFor } from "./seo";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const COOKIE_NAME = "flumixa-lang";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function writeCookie(value: Lang) {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_NAME}=${value}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}

function langFromPath(pathname: string | null): Lang | null {
  if (pathname === LANG_PATH.en) return "en";
  if (pathname === LANG_PATH.ru) return "ru";
  return null;
}

export function LanguageProvider({ children, initialLang = "en" }: { children: ReactNode; initialLang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const pathname = usePathname();

  // The root layout is not re-rendered on client navigation, so a move to a pinned
  // URL has to update the language here.
  useEffect(() => {
    const pinned = langFromPath(pathname);
    if (pinned && pinned !== lang) {
      setLangState(pinned);
      writeCookie(pinned);
    }
  }, [pathname, lang]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    const seo = seoFor(lang);
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    writeCookie(l);
  }, []);

  const value = useMemo<LanguageContextValue>(() => ({ lang, setLang, t: DICT[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
