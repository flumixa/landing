import { cookies, headers } from "next/headers";
import type { Lang } from "./i18n";
import { LANG_COOKIE, PINNED_LANG_HEADER } from "@/proxy";

/**
 * `/en` and `/ru` pin the language through a proxy header; `/` falls back to the
 * visitor's stored choice and then to Accept-Language.
 */
export async function detectLang(): Promise<Lang> {
  const h = await headers();
  const pinned = h.get(PINNED_LANG_HEADER);
  if (pinned === "en" || pinned === "ru") return pinned;
  const c = await cookies();
  const cookieLang = c.get(LANG_COOKIE)?.value;
  if (cookieLang === "en" || cookieLang === "ru") return cookieLang;
  const al = (h.get("accept-language") || "").toLowerCase();
  return al.split(",").some((t) => t.trim().split(";")[0].startsWith("ru")) ? "ru" : "en";
}
