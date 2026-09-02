import type { Metadata } from "next";
import { Landing } from "@/components/Landing";
import { buildMetadata } from "@/lib/metadata";
import { LANG_PATH } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("en", LANG_PATH.en);

export default function EnglishPage() {
  return <Landing />;
}
