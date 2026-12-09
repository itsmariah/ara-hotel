import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { formatPlace } from "@/config/format";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { SuitesPreview } from "@/components/home/SuitesPreview";
import { ExperiencesPreview } from "@/components/home/ExperiencesPreview";
import { Gastronomy } from "@/components/home/Gastronomy";
import { Location } from "@/components/home/Location";
import { FinalCta } from "@/components/home/FinalCta";

/** Título com a cidade, se preenchida (mapa do site, 4.1). Sem ela, vale o título padrão do layout. */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Home");
  const place = formatPlace(hotelConfig.address);
  return place ? { title: { absolute: t("metaTitle", { place }) } } : {};
}

/** Início: as sete seções do mapa do site, na ordem. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <SuitesPreview />
      <ExperiencesPreview />
      <Gastronomy />
      <Location />
      <FinalCta />
    </>
  );
}
