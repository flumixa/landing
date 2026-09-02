import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { SEO_EN } from "@/lib/seo";

export const alt = SEO_EN.ogImageAlt;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage("en");
}
