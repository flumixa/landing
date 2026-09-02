"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { LANG_PATH, SITE } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";

const LANGS: Array<{ code: Lang; label: string }> = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

export function Nav() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  // `/en` and `/ru` are pinned to one language, so switching there is a real navigation.
  const pinned = pathname === LANG_PATH.en || pathname === LANG_PATH.ru;

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a className="nav-logo" href="#top" aria-label={SITE.name}>
          <Image src="/logo.svg" alt={SITE.name} width={125} height={56} priority />
        </a>
        <div className="nav-links">
          <a href="#features">{t.nav.features}</a>
          <a href="#screenshots">{t.nav.screenshots}</a>
          <a href="#install">{t.nav.install}</a>
          <a href="#roadmap">{t.nav.roadmap}</a>
          <a href="#faq">{t.nav.faq}</a>
        </div>
        <div className="nav-spacer" />
        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label={t.a11y.langSwitcher}>
            {LANGS.map(({ code, label }) => (
              <Link
                key={code}
                className={lang === code ? "active" : ""}
                href={LANG_PATH[code]}
                hrefLang={code}
                aria-current={lang === code ? "true" : undefined}
                onClick={(e) => {
                  // On `/` the switch stays instant; the href is there for crawlers.
                  if (!pinned) {
                    e.preventDefault();
                    setLang(code);
                  }
                }}
              >
                {label}
              </Link>
            ))}
          </div>
          <a
            className="btn btn-ghost"
            href={SITE.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="icon" aria-hidden />
            GitHub
          </a>
          <a
            className="btn btn-primary"
            href={`${SITE.repo}/releases`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.cta.download}
          </a>
        </div>
      </div>
    </nav>
  );
}
