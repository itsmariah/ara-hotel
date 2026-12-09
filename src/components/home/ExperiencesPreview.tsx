import { getTranslations } from "next-intl/server";
import type { PhotoName } from "@/content/photos";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

const experiences: { key: string; photo: PhotoName }[] = [
  { key: "jangada", photo: "jangadaSunset" },
  { key: "cliffWalk", photo: "cliffWalk" },
  { key: "spa", photo: "spaTreatmentRoom" },
  { key: "yoga", photo: "yogaDeckSunrise" },
];

/** 4. Experiências: quatro momentos, com foto e nome. */
export async function ExperiencesPreview() {
  const t = await getTranslations();

  return (
    <section aria-labelledby="home-experiences" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <SectionHeading id="home-experiences" title={t("Home.experiencesTitle")} text={t("Home.experiencesText")} />
        <TextLink href="/experiencias" className="shrink-0">
          {t("Home.experiencesLink")}
        </TextLink>
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
        {experiences.map((item, index) => (
          // Alterna a altura dos cards no computador, como uma linha de arcos de alturas diferentes.
          <li key={item.key} className={index % 2 === 1 ? "lg:mt-16" : ""}>
            <Photo name={item.photo} sizes="(min-width: 1024px) 23vw, 45vw" className="aspect-3/4" />
            <h3 className="mt-5 font-serif text-2xl">{t(`Experiences.${item.key}`)}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
