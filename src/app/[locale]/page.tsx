import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BookButton } from "@/components/ui/BookButton";
import heroLandscape from "../../../public/images/hero/hero-01-landscape.jpg";

/**
 * Início. Por enquanto só a abertura, para validar a fundação (fontes, cores, imagens, menu).
 * As demais seções do mapa do site entram na subetapa 7.2.
 */
export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <section className="relative isolate flex min-h-[calc(100dvh-5rem)] items-end overflow-hidden">
      <Image
        src={heroLandscape}
        alt={t("heroImageAlt")}
        fill
        sizes="100vw"
        placeholder="blur"
        loading="eager"
        fetchPriority="high"
        className="-z-10 object-cover"
      />
      {/* Véu em Forest só na base, para o texto ter contraste sem escurecer a foto toda. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-forest/85 via-forest/30 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-6 pb-20 text-linen lg:px-10 lg:pb-28">
        <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{t("heroTitle")}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-linen/90">{t("heroText")}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <BookButton tone="light" />
          <Link
            href="/suites"
            className="inline-flex min-h-11 items-center border border-linen/70 px-6 text-xs font-semibold uppercase tracking-label transition-colors duration-300 hover:bg-linen hover:text-forest"
          >
            {t("seeSuites")}
          </Link>
        </div>
      </div>
    </section>
  );
}
