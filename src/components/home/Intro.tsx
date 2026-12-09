import { getTranslations } from "next-intl/server";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/**
 * 2. Apresentação: o que é o ARÁ, ao lado de uma foto recortada em arco.
 * Usa a fachada, e não a hero-02 do mapa do site, porque a hero-02 já passa na abertura logo acima.
 */
export async function Intro() {
  const t = await getTranslations("Home");

  return (
    <section aria-labelledby="home-intro" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 lg:gap-24 lg:px-10 lg:py-36">
      <Photo
        name="facadeGoldenHour"
        arch
        sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 90vw"
        className="mx-auto aspect-4/5 w-full max-w-md md:max-w-none"
      />
      <div>
        <SectionHeading id="home-intro" label={t("introLabel")} title={t("introTitle")} text={t("introText")} />
        <TextLink href="/o-hotel" className="mt-10">
          {t("introLink")}
        </TextLink>
      </div>
    </section>
  );
}
