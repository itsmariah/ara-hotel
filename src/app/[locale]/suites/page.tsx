import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { hotelConfig } from "@/config/hotel";
import { formatPrice } from "@/config/format";
import { sharedAmenities } from "@/config/suites";
import { suiteCover } from "@/content/photos";
import { AmenityList } from "@/components/suites/AmenityList";
import { CtaBand } from "@/components/ui/CtaBand";
import { InfoLine } from "@/components/ui/InfoLine";
import { PageHero } from "@/components/ui/PageHero";
import { SplitSection } from "@/components/ui/SplitSection";
import { TextLink } from "@/components/ui/TextLink";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("SuitesPage");
  const { count } = hotelConfig.suites;
  return pageMetadata({
    path: "/suites",
    title: t("metaTitle"),
    description: count ? t("metaDescriptionCount", { count }) : t("metaDescription"),
  });
}

/** Suítes (mapa do site, 4.2): uma faixa por categoria, o que há em todas e as regras da casa. */
export default async function SuitesPage() {
  const t = await getTranslations();
  const { suites, amenities, booking } = hotelConfig;
  const shared = sharedAmenities(amenities);
  const checkTimes = [
    booking.checkIn && t("SuitesPage.checkIn", { time: booking.checkIn }),
    booking.checkOut && t("SuitesPage.checkOut", { time: booking.checkOut }),
  ];
  const policies = [booking.childrenPolicy, booking.cancellationPolicy];
  const hasGoodToKnow = [...checkTimes, ...policies].some(Boolean);

  return (
    <>
      <PageHero title={t("SuitesPage.title")} text={t("SuitesPage.text")} photo="suiteOceanBedroom" />

      <div className="mx-auto flex max-w-7xl flex-col gap-24 px-6 py-24 lg:gap-36 lg:px-10 lg:py-36">
        {suites.categories.map((suite, index) => {
          const details = [
            suite.areaM2 && t("SuitePage.area", { area: suite.areaM2 }),
            suite.maxGuests && t("SuitePage.guests", { count: suite.maxGuests }),
            suite.priceFrom && t("Common.priceFrom", { price: formatPrice(suite.priceFrom) }),
          ];
          return (
            <SplitSection
              key={suite.key}
              id={`suite-${suite.slug}`}
              title={t(`Suites.${suite.key}.name`)}
              photo={suiteCover[suite.key]}
              arch
              reverse={index % 2 === 1}
            >
              <p>{t(`Suites.${suite.key}.text`)}</p>
              <InfoLine items={details} className="text-forest" />
              <TextLink href={`/suites/${suite.slug}`}>{t(`Suites.${suite.key}.see`)}</TextLink>
            </SplitSection>
          );
        })}
      </div>

      {shared.length > 0 || hasGoodToKnow ? (
        <section className="bg-paper">
          <div className="mx-auto grid max-w-7xl gap-20 px-6 py-24 lg:grid-cols-[1.4fr_1fr] lg:px-10 lg:py-32">
            {shared.length > 0 ? (
              <div>
                <h2 className="mb-10 font-serif text-4xl">{t("SuitesPage.amenitiesTitle")}</h2>
                <AmenityList items={shared} />
              </div>
            ) : null}
            {hasGoodToKnow ? (
              <div>
                <h2 className="mb-10 font-serif text-4xl">{t("SuitesPage.goodToKnowTitle")}</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-ink-soft">
                  <InfoLine items={checkTimes} className="text-forest" />
                  {policies.filter(Boolean).map((policy) => (
                    <p key={policy}>{policy}</p>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
