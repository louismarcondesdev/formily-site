import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/formily/LegalPage";
import { privacy } from "@/config/legal";

export const metadata: Metadata = pageMetadata({ title: privacy.title, description: privacy.description, path: "/politica-de-privacidade" });

export default function Page() {
  return <LegalPage title={privacy.title} intro={privacy.intro} sections={privacy.sections} />;
}
