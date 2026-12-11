import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/formily/LegalPage";
import { cookies } from "@/config/legal";

export const metadata: Metadata = pageMetadata({ title: cookies.title, description: cookies.description, path: "/politica-de-cookies" });

export default function Page() {
  return <LegalPage title={cookies.title} intro={cookies.intro} sections={cookies.sections} />;
}
