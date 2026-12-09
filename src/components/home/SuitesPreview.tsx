import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { SuiteCardList } from "@/components/suites/SuiteCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/** 3. Suítes: um card por categoria configurada, com preço só se preenchido. */
export async function SuitesPreview() {
  const t = await getTranslations("Home");
  const { count, categories } = hotelConfig.suites;

  return (
    <section aria-labelledby="home-suites" className="bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeading
          id="home-suites"
          title={t("suitesTitle")}
          text={count ? t("suitesTextCount", { count }) : t("suitesText")}
        />
        <div className="mt-16">
          <SuiteCardList suites={categories} />
        </div>
        <TextLink href="/suites" className="mt-14">
          {t("suitesLink")}
        </TextLink>
      </div>
    </section>
  );
}
