import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { hotelConfig } from "@/config/hotel";
import { formatPrice } from "@/config/format";
import { findSuite, suiteAmenities } from "@/config/suites";
import { existingPhotos, suiteCover, suiteGallery } from "@/content/photos";
import { AmenityList } from "@/components/suites/AmenityList";
import { SuiteCardList } from "@/components/suites/SuiteCard";
import { BookButton } from "@/components/ui/BookButton";
import { Gallery } from "@/components/ui/Gallery";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { TextLink } from "@/components/ui/TextLink";

/** Uma página por categoria configurada, gerada no build. */
export function generateStaticParams() {
  return hotelConfig.suites.categories.map((suite) => ({ categoria: suite.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/suites/[categoria]">): Promise<Metadata> {
  const { categoria } = await params;
  const suite = findSuite(hotelConfig.suites.categories, categoria);
  if (!suite) return {};
  const t = await getTranslations("Suites");
  return pageMetadata({ path: `/suites/${suite.slug}`, title: t(`${suite.key}.name`), description: t(`${suite.key}.line`) });
}

/**
 * Página de cada categoria (mapa do site, 4.3): modelo único, preenchido pela configuração.
 * A categoria vem da URL, então o conteúdo fica num <Suspense>: a casca da página é a mesma
 * para as três e já vem pré-carregada, o que deixa a navegação instantânea.
 */
export default function SuitePage({ params }: PageProps<"/[locale]/suites/[categoria]">) {
  return (
    <Suspense fallback={<SuiteSkeleton />}>
      <SuiteContent params={params} />
    </Suspense>
  );
}

/** Mesma altura da abertura, para a página não pular quando o conteúdo chegar. */
function SuiteSkeleton() {
  return <div aria-hidden="true" className="min-h-[70svh] animate-pulse bg-sand/45" />;
}

async function SuiteContent({ params }: { params: PageProps<"/[locale]/suites/[categoria]">["params"] }) {
  const { categoria } = await params;
  const { categories } = hotelConfig.suites;
  const suite = findSuite(categories, categoria);
  if (!suite) notFound();

  const t = await getTranslations();
  const key = suite.key;
  const name = t(`Suites.${key}.name`);

  const facts = [
    suite.areaM2 && { icon: "area", text: t("SuitePage.area", { area: suite.areaM2 }) },
    suite.maxGuests && { icon: "guests", text: t("SuitePage.guests", { count: suite.maxGuests }) },
    suite.bed && { icon: "bed", text: suite.bed },
    suite.seaView && { icon: "sea-view", text: t("SuitePage.seaView") },
  ].filter(Boolean) as { icon: IconName; text: string }[];

  // A frase da banheira só entra na categoria que tem banheira (mapa do site, 4.3).
  const secondParagraph = [
    t(`Suites.${key}.text2`),
    key === "ocean" && suite.bathtub ? t("Suites.ocean.text2Bathtub") : "",
  ].filter(Boolean).join(" ");

  const gallery = existingPhotos(suiteGallery[key]).map((photo) => ({ src: photo.src, alt: t(`Photos.${photo.name}`) }));
  const amenities = suiteAmenities(hotelConfig.amenities, suite);
  const others = categories.filter((other) => other.key !== key);

  return (
    <>
      <PageHero title={name} text={t(`Suites.${key}.line`)} photo={suiteCover[key]} />

      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.4fr_1fr] lg:gap-24 lg:px-10 lg:py-32">
        <div className="flex max-w-2xl flex-col gap-6 text-xl leading-relaxed text-ink-soft">
          <p>{t(`Suites.${key}.text`)}</p>
          <p>{secondParagraph}</p>
        </div>

        {facts.length > 0 ? (
          <div>
            <h2 className="mb-8 text-xs font-semibold uppercase tracking-label text-ink-soft">{t("SuitePage.detailsTitle")}</h2>
            <ul className="flex flex-col gap-5">
              {facts.map((fact) => (
                <li key={fact.icon} className="flex items-center gap-4 text-lg">
                  <Icon name={fact.icon} className="shrink-0 text-foliage" />
                  {fact.text}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {gallery.length >= 2 ? (
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
          <Gallery photos={gallery} />
        </div>
      ) : null}

      <section aria-labelledby="suite-book" className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.4fr_1fr] lg:gap-24 lg:px-10 lg:py-32">
          {amenities.length > 0 ? (
            <div>
              <h2 className="mb-10 font-serif text-4xl">{t("SuitePage.amenitiesTitle")}</h2>
              <AmenityList items={amenities} />
            </div>
          ) : null}
          <div className="flex flex-col items-start gap-6 lg:pt-2">
            <h2 id="suite-book" className="font-serif text-4xl">{name}</h2>
            {suite.priceFrom ? (
              <p className="text-lg">
                {t("Common.priceFrom", { price: formatPrice(suite.priceFrom) })}{" "}
                <span className="text-ink-soft">{t("Common.perNight")}</span>
              </p>
            ) : null}
            <BookButton label={t("SuitePage.bookThis")} suite={suite.slug} />
          </div>
        </div>
      </section>

      {others.length > 0 ? (
        <section aria-labelledby="suite-others" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <h2 id="suite-others" className="font-serif text-4xl sm:text-5xl">{t("SuitePage.othersTitle")}</h2>
            <TextLink href="/suites">{t("SuitePage.allSuites")}</TextLink>
          </div>
          <SuiteCardList suites={others} />
        </section>
      ) : null}
    </>
  );
}
