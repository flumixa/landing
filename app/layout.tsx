import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
import { CookieConsentProvider } from "@/lib/CookieConsentContext";
import { JsonLd } from "@/components/JsonLd";
import { YandexMetrikaIfConsented } from "@/components/YandexMetrikaIfConsented";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { buildMetadata } from "@/lib/metadata";
import { detectLang } from "@/lib/lang-server";
import { REGION_COOKIE } from "@/proxy";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const lang = await detectLang();
  return { ...buildMetadata(lang, "/"), generator: "Next.js" };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0B0D" },
  ],
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await detectLang();
  const c = await cookies();
  const country = c.get(REGION_COOKIE)?.value ?? "";
  return (
    <html lang={lang} data-lang={lang} className={`${inter.variable} ${jetbrains.variable}`}>
      <body>
        <LanguageProvider initialLang={lang}>
          <CookieConsentProvider country={country}>
            {children}
            <YandexMetrikaIfConsented />
            <CookieConsentBanner />
          </CookieConsentProvider>
        </LanguageProvider>
        <JsonLd lang={lang} />
      </body>
    </html>
  );
}
