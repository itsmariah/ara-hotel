import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { hotelConfig } from "@/config/hotel";
import type { PhotoName } from "@/content/photos";
import { CtaBand } from "@/components/ui/CtaBand";
import { InfoLine } from "@/components/ui/InfoLine";
import { PageHero } from "@/components/ui/PageHero";
import { SplitSection } from "@/components/ui/SplitSection";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("GastronomyPage");
  return pageMetadata({ path: "/gastronomia", title: t("metaTitle"), description: t("metaDescription") });
}

/** Gastronomia (mapa do site, 4.5): restaurante, café, bar e, se ligada, a mesa no deck. */
export default async function GastronomyPage() {
  const t = await getTranslations("GastronomyPage");
  const restaurant = hotelConfig.restaurant;

  const sections: { id: string; title: string; text: string; info: unknown[]; photo: PhotoName }[] = [
    {
      id: "restaurante",
      title: restaurant.name ?? t("restaurantTitle"),
      text: t("restaurantText"),
      info: [restaurant.hours, restaurant.openToNonGuests && t("openToNonGuests")],
      photo: "fireKitchen",
    },
    { id: "cafe-da-manha", title: t("breakfastTitle"), text: t("breakfastText"), info: [restaurant.breakfastHours], photo: "breakfastTapioca" },
    { id: "bar", title: t("barTitle"), text: t("barText"), info: [restaurant.barHours], photo: "cocktailCaju" },
  ];
  if (restaurant.deckDinner) {
    sections.push({ id: "mesa-no-deck", title: t("deckTitle"), text: t("deckText"), info: [], photo: "tableBySea" });
  }

  return (
    <>
      <PageHero title={t("title")} text={t("text")} photo="restaurantDusk" />

      <div className="mx-auto flex max-w-7xl flex-col gap-24 px-6 py-24 lg:gap-36 lg:px-10 lg:py-36">
        {sections.map((section, index) => (
          <section key={section.id} aria-labelledby={section.id}>
            <SplitSection id={section.id} title={section.title} photo={section.photo} reverse={index % 2 === 1}>
              <p>{section.text}</p>
              <InfoLine items={section.info} className="text-forest" />
            </SplitSection>
          </section>
        ))}

        <p className="mx-auto max-w-xl text-center font-serif text-2xl leading-snug text-balance">{t("note")}</p>
      </div>

      <CtaBand />
    </>
  );
}
