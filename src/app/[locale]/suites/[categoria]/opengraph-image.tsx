import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { findSuite } from "@/config/suites";
import { suiteCover } from "@/content/photos";
import messages from "@/messages/pt.json";
import { ogContentType, ogSize, renderOgImage } from "@/seo/og";

// Imagem de compartilhamento de cada categoria: a foto principal dela (ou a de abertura, se ainda não existir).
export const alt = `${messages.SuitesPage.title} · ${messages.Metadata.siteName}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return hotelConfig.suites.categories.map((suite) => ({ categoria: suite.slug }));
}

export default async function Image({ params }: { params: Promise<{ locale: string; categoria: string }> }) {
  const { locale, categoria } = await params;
  const t = await getTranslations({ locale });
  const suite = findSuite(hotelConfig.suites.categories, categoria);
  if (!suite) return renderOgImage({ title: t("SuitesPage.title") });
  return renderOgImage({ title: t(`Suites.${suite.key}.name`), photo: suiteCover[suite.key] });
}
