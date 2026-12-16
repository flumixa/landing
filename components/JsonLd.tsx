import { DICT, type Lang } from "@/lib/i18n";
import { BETA_ASSETS, BETA_RELEASE_URL, BETA_TAG, betaDownloadUrl } from "@/lib/release";
import { SITE, seoFor } from "@/lib/seo";

/** FAQ answers carry inline markup for the page; structured data wants plain text. */
function plain(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

export function JsonLd({ lang }: { lang: Lang }) {
  const t = DICT[lang];
  const seo = seoFor(lang);
  const installUrl = `${SITE.url}/${lang}#install`;
  const appId = `${SITE.url}/#software`;
  const orgId = `${SITE.url}/#organization`;
  const personId = `${SITE.url}/#author`;

  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": appId,
    name: SITE.name,
    alternateName: ["Flumixa FMS", "FMS"],
    applicationCategory: "MultimediaApplication",
    applicationSubCategory: "Live streaming software",
    operatingSystem: "macOS (Apple Silicon), Windows (x64), Linux (x64)",
    description: seo.description,
    url: SITE.url,
    image: `${SITE.url}/opengraph-image`,
    softwareVersion: BETA_TAG.slice(1),
    releaseNotes: BETA_RELEASE_URL,
    downloadUrl: (Object.keys(BETA_ASSETS) as Array<keyof typeof BETA_ASSETS>).map(betaDownloadUrl),
    installUrl,
    softwareHelp: { "@type": "CreativeWork", url: installUrl },
    isAccessibleForFree: true,
    inLanguage: ["en", "ru"],
    author: { "@id": personId },
    publisher: { "@id": orgId },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      category: "free",
    },
    featureList: t.features.items.map((f) => `${f.t}: ${f.d}`),
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: SITE.shortName,
    url: SITE.url,
    logo: `${SITE.url}/logo.svg`,
    sameAs: [SITE.repo],
    founder: { "@id": personId },
  };

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: lang === "ru" ? SITE.authorRu : SITE.author,
    url: SITE.url,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: seo.description,
    inLanguage: ["en", "ru"],
    publisher: { "@id": orgId },
    about: { "@id": appId },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE.url}/#faq`,
    inLanguage: lang,
    mainEntity: t.faq.items.map((it) => ({
      "@type": "Question",
      name: plain(it.q),
      acceptedAnswer: { "@type": "Answer", text: plain(it.a) },
    })),
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${SITE.url}/#quickstart`,
    name: t.quickstart.title,
    description: t.quickstart.sub,
    inLanguage: lang,
    tool: [{ "@type": "HowToTool", name: SITE.name }],
    step: t.quickstart.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.t,
      text: s.d,
      url: `${SITE.url}/#quickstart`,
    })),
  };

  const blocks = [softwareApp, organization, person, website, faq, howTo];

  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
