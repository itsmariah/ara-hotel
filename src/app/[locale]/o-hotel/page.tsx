import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { BookButton } from "@/components/ui/BookButton";
import { CtaBand } from "@/components/ui/CtaBand";
import { OutlineLink } from "@/components/ui/OutlineLink";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("HotelPage");
  return pageMetadata({ path: "/o-hotel", title: t("metaTitle"), description: t("metaDescription") });
}

/**
 * O Hotel (mapa do site, 4.6): a falésia, o arco e os materiais.
 * A seção "Compromissos" fica de fora até haver práticas reais e verificáveis para contar.
 */
export default async function HotelPage() {
  const t = await getTranslations();

  return (
    <>
      <PageHero title={t("HotelPage.title")} text={t("HotelPage.text")} photo="heroLandscape" />

      {/* A falésia: só texto, grande, como uma pausa entre as fotos. */}
      <section aria-labelledby="a-falesia" className="mx-auto max-w-4xl px-6 py-24 text-center lg:py-36">
        <h2 id="a-falesia" className="text-xs font-semibold uppercase tracking-label text-ink-soft">
          {t("HotelPage.cliffTitle")}
        </h2>
        <p className="mt-8 font-serif text-3xl leading-snug text-balance sm:text-4xl">{t("HotelPage.cliffText")}</p>
      </section>

      {/* O arco: a fachada em arco e, deslocada, a sombra do cobogó. */}
      <section aria-labelledby="o-arco" className="bg-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:gap-24 lg:px-10 lg:py-32">
          <div className="relative pb-20 sm:pb-28">
            <Photo name="facadeGoldenHour" arch sizes="(min-width: 1024px) 40vw, 80vw" className="aspect-4/5 w-4/5" />
            <div className="absolute bottom-0 right-0 w-2/5 border-8 border-paper">
              <Photo name="cobogoLight" sizes="(min-width: 1024px) 20vw, 45vw" className="aspect-4/5" />
            </div>
          </div>
          <div className="max-w-xl">
            <h2 id="o-arco" className="font-serif text-4xl leading-[1.1] sm:text-5xl">{t("HotelPage.archTitle")}</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{t("HotelPage.archText")}</p>
          </div>
        </div>
      </section>

      {/* Os materiais: texto e dois detalhes lado a lado. */}
      <section aria-labelledby="os-materiais" className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:gap-24 lg:px-10 lg:py-36">
        <div className="max-w-xl">
          <h2 id="os-materiais" className="font-serif text-4xl leading-[1.1] text-balance sm:text-5xl">
            {t("HotelPage.materialsTitle")}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{t("HotelPage.materialsText")}</p>
        </div>
        <div className="grid grid-cols-2 gap-5 lg:order-first">
          <Photo name="detailCeramics" sizes="(min-width: 1024px) 22vw, 45vw" className="aspect-4/5" />
          <Photo name="detailStrawWeave" sizes="(min-width: 1024px) 22vw, 45vw" className="mt-16 aspect-4/5" />
        </div>
      </section>

      <CtaBand>
        <OutlineLink href="/suites">{t("Common.seeSuites")}</OutlineLink>
        <BookButton />
      </CtaBand>
    </>
  );
}
