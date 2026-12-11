import type { Metadata } from "next";
import { site } from "@/config/site";

/** Imagem de compartilhamento (1200x630) usada em Open Graph e Twitter Card. */
export const ogImage = {
  url: "/seo/og-formily.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name}: logotipo e fachada`,
} as const;

type PageMeta = { title: string; description: string; path: string };

/** Metadados completos de uma página: título/descrição próprios, canonical e cartões sociais coerentes. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const social = `${title} | ${site.shortName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: site.locale, siteName: site.name, title: social, description, url: path, images: [ogImage] },
    twitter: { card: "summary_large_image", title: social, description, images: [ogImage.url] },
  };
}
