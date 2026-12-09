import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/** 5. Gastronomia: foto grande do restaurante e o texto da cozinha. */
export async function Gastronomy() {
  const t = await getTranslations("Home");
  const name = hotelConfig.restaurant.name;

  return (
    <section aria-labelledby="home-gastronomy" className="bg-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:px-10 lg:py-32">
        <Photo name="restaurantDusk" sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 100vw" className="aspect-3/2" />
        <div>
          <SectionHeading
            id="home-gastronomy"
            label={name ? t("gastronomyLabelNamed", { name }) : t("gastronomyLabel")}
            title={t("gastronomyTitle")}
            text={t("gastronomyText")}
          />
          <TextLink href="/gastronomia" className="mt-10">
            {t("gastronomyLink")}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
