import type { Metadata } from "next";
import { Landing } from "@/components/Landing";
import { buildMetadata } from "@/lib/metadata";
import { LANG_PATH } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("ru", LANG_PATH.ru);

export default function RussianPage() {
  return <Landing />;
}
