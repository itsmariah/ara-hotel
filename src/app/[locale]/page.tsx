import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { hotelConfig } from "@/config/hotel";
import { formatPlace } from "@/config/format";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { SuitesPreview } from "@/components/home/SuitesPreview";
import { ExperiencesPreview } from "@/components/home/ExperiencesPreview";
import { Gastronomy } from "@/components/home/Gastronomy";
import { Location } from "@/components/home/Location";
import { CtaBand } from "@/components/ui/CtaBand";
import { HotelJsonLd } from "@/seo/HotelJsonLd";

/** Título com a cidade, se preenchida (mapa do site, 4.1). Sem ela, o título padrão do site. */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const place = formatPlace(hotelConfig.address);
  return pageMetadata({
    path: "/",
    title: place ? t("Home.metaTitle", { place }) : t("Metadata.defaultTitle"),
    description: t("Metadata.defaultDescription"),
    absoluteTitle: true,
  });
}

/** Início: as sete seções do mapa do site, na ordem. */
export default function HomePage() {
  return (
    <>
      <HotelJsonLd />
      <Hero />
      <Intro />
      <SuitesPreview />
      <ExperiencesPreview />
      <Gastronomy />
      <Location />
      <CtaBand />
    </>
  );
}
