import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/formily/LegalPage";
import { terms } from "@/config/legal";

export const metadata: Metadata = pageMetadata({ title: terms.title, description: terms.description, path: "/termos-de-uso" });

export default function Page() {
  return <LegalPage title={terms.title} intro={terms.intro} sections={terms.sections} />;
}
