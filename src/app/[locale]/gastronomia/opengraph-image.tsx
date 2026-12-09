import { getTranslations } from "next-intl/server";
import messages from "@/messages/pt.json";
import { routing } from "@/i18n/routing";
import { ogContentType, ogSize, renderOgImage } from "@/seo/og";

// Imagem de compartilhamento de Gastronomia. O alt vem do português; com o inglês ligado, vira generateImageMetadata.
export const alt = `${messages.GastronomyPage.title} · ${messages.Metadata.siteName}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Uma imagem por idioma, gerada no build. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return renderOgImage({ title: t("GastronomyPage.title"), photo: "restaurantDusk" });
}
