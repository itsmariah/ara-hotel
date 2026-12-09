import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { hotelConfig } from "@/config/hotel";
import { whatsappHref } from "@/config/links";
import { experienceKeys } from "@/config/schema";
import { experiencePhoto } from "@/content/photos";
import { Icon } from "@/components/ui/Icon";
import { InfoLine } from "@/components/ui/InfoLine";
import { PageHero } from "@/components/ui/PageHero";
import { SplitSection } from "@/components/ui/SplitSection";
import { TextLink } from "@/components/ui/TextLink";

/** Experiências que têm uma observação fixa no fim da linha de informação (mapa do site, 4.4). */
const withNote = new Set(["jangada", "spa"]);

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ExperiencesPage");
  return pageMetadata({ path: "/experiencias", title: t("metaTitle"), description: t("metaDescription") });
}

/**
 * Experiências (mapa do site, 4.4): só as ligadas na configuração, com foto alternando de lado.
 * A abertura usa a piscina ao pôr do sol: com a jangada, a mesma foto se repetiria logo no primeiro item.
 */
export default async function ExperiencesPage() {
  const t = await getTranslations();
  const items = experienceKeys.filter((key) => hotelConfig.experiences[key].enabled);
  const whatsapp = whatsappHref(hotelConfig.contact.whatsapp);

  return (
    <>
      <PageHero title={t("ExperiencesPage.title")} text={t("ExperiencesPage.text")} photo="heroExperience" />

      <ul className="mx-auto flex max-w-7xl flex-col gap-24 px-6 py-24 lg:gap-36 lg:px-10 lg:py-36">
        {items.map((key, index) => {
          const data = hotelConfig.experiences[key];
          return (
            <li key={key}>
              <SplitSection
                id={`experiencia-${key}`}
                title={t(`Experiences.${key}.title`)}
                photo={experiencePhoto[key]}
                reverse={index % 2 === 1}
                headingLevel={2}
              >
                <p>{t(`Experiences.${key}.text`)}</p>
                <InfoLine
                  items={[data.duration, data.condition, data.level, data.schedule, withNote.has(key) && t(`Experiences.${key}.note`)]}
                  className="text-forest"
                />
              </SplitSection>
            </li>
          );
        })}
      </ul>

      <section className="bg-paper">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-10 px-6 py-24 text-center lg:py-32">
          <p className="font-serif text-3xl leading-snug text-balance sm:text-4xl">{t("ExperiencesPage.ctaText")}</p>
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-3 bg-forest px-6 text-xs font-semibold uppercase tracking-label text-linen transition-colors hover:bg-ink-soft"
            >
              <Icon name="message" size={20} />
              {t("ExperiencesPage.ctaWhatsapp")}
              <span className="sr-only"> {t("A11y.opensInNewTab")}</span>
            </a>
          ) : (
            <TextLink href="/contato">
              {t("ExperiencesPage.ctaContact")}
            </TextLink>
          )}
        </div>
      </section>
    </>
  );
}
