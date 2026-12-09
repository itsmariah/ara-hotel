import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { photos } from "@/content/photos";
import { BookButton } from "@/components/ui/BookButton";
import { HeroSlideshow } from "./HeroSlideshow";

const heroPhotos = ["heroLandscape", "heroArchitecture", "heroExperience"] as const;

/** 1. Abertura: as três fotos de abertura em sequência lenta, o slogan e os dois caminhos principais. */
export async function Hero() {
  const t = await getTranslations();
  const slides = heroPhotos.map((name) => ({ src: photos[name], alt: t(`Photos.${name}`) }));

  return (
    <section className="relative isolate flex min-h-[calc(100dvh-5rem)] items-end overflow-hidden">
      <HeroSlideshow slides={slides} pauseLabel={t("A11y.pauseSlideshow")} playLabel={t("A11y.playSlideshow")} />
      {/* Véu em Forest só na base, para o texto ter contraste sem escurecer a foto toda. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-forest/85 via-forest/30 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-6 pb-20 text-linen lg:px-10 lg:pb-28">
        <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{t("Home.heroTitle")}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-linen/90">{t("Home.heroText")}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <BookButton tone="light" />
          <Link
            href="/suites"
            className="inline-flex min-h-11 items-center border border-linen/70 px-6 text-xs font-semibold uppercase tracking-label transition-colors duration-300 hover:bg-linen hover:text-forest"
          >
            {t("Home.seeSuites")}
          </Link>
        </div>
      </div>
    </section>
  );
}
