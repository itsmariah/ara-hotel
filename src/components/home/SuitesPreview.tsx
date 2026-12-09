import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { formatPrice } from "@/config/format";
import type { SuiteKey } from "@/config/schema";
import type { PhotoName } from "@/content/photos";
import { Link } from "@/i18n/navigation";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/** Foto do card de cada categoria. */
const cardPhoto: Record<SuiteKey, PhotoName> = {
  garden: "suiteGardenLiving",
  ocean: "suiteOceanBedroom",
  villa: "villaPrivatePool",
};

/** 3. Suítes: um card por categoria configurada, com preço só se preenchido. */
export async function SuitesPreview() {
  const t = await getTranslations();
  const { count, categories } = hotelConfig.suites;

  return (
    <section aria-labelledby="home-suites" className="bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeading
          id="home-suites"
          title={t("Home.suitesTitle")}
          text={count ? t("Home.suitesTextCount", { count }) : t("Home.suitesText")}
        />

        {/* No celular, uma faixa com rolagem lateral (o próximo card aparece pela metade); do tablet em diante, grade. */}
        <ul className="-mx-6 mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
          {categories.map((suite) => (
            <li key={suite.key} className="group relative flex w-[78%] shrink-0 snap-start flex-col md:w-auto">
              <Photo
                name={cardPhoto[suite.key]}
                arch
                zoomOnHover
                sizes="(min-width: 1280px) 384px, (min-width: 768px) 30vw, 90vw"
                className="aspect-4/5"
              />
              <h3 className="mt-7 font-serif text-3xl">
                {/* O link cobre o card inteiro (::after), mas só o nome é lido como texto do link. */}
                <Link href={`/suites/${suite.slug}`} className="after:absolute after:inset-0">
                  {t(`Suites.${suite.key}.name`)}
                </Link>
              </h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{t(`Suites.${suite.key}.line`)}</p>
              {suite.priceFrom ? (
                <p className="mt-4 text-sm font-medium">{t("Home.priceFrom", { price: formatPrice(suite.priceFrom) })}</p>
              ) : null}
            </li>
          ))}
        </ul>

        <TextLink href="/suites" className="mt-14">
          {t("Home.suitesLink")}
        </TextLink>
      </div>
    </section>
  );
}
