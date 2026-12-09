import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import type { ExperienceKey } from "@/config/schema";
import { experiencePhoto } from "@/content/photos";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/** As quatro que a Início destaca (mapa do site, 4.1). Uma desligada na configuração some daqui também. */
const highlights: ExperienceKey[] = ["jangada", "cliffWalk", "spa", "yoga"];

/** 4. Experiências: quatro momentos, com foto e nome. */
export async function ExperiencesPreview() {
  const t = await getTranslations();
  const items = highlights.filter((key) => hotelConfig.experiences[key].enabled);

  return (
    <section aria-labelledby="home-experiences" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <SectionHeading id="home-experiences" title={t("Home.experiencesTitle")} text={t("Home.experiencesText")} />
        <TextLink href="/experiencias" className="shrink-0">
          {t("Home.experiencesLink")}
        </TextLink>
      </div>

      {items.length > 0 ? (
        <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {items.map((key, index) => (
            // Alterna a altura dos cards no computador, como uma linha de arcos de alturas diferentes.
            <li key={key} className={index % 2 === 1 ? "lg:mt-16" : ""}>
              <Photo name={experiencePhoto[key]} sizes="(min-width: 1024px) 23vw, 45vw" className="aspect-3/4" />
              <h3 className="mt-5 font-serif text-2xl">{t(`Experiences.${key}.title`)}</h3>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
