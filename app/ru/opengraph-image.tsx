import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { SEO_RU } from "@/lib/seo";

export const alt = SEO_RU.ogImageAlt;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage("ru");
}
