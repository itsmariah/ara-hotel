import { getTranslations } from "next-intl/server";
import { BookButton } from "@/components/ui/BookButton";

/** 7. Chamada final: o sol pousado no horizonte, o convite e o Reservar. */
export async function FinalCta() {
  const t = await getTranslations("Home");

  return (
    <section aria-labelledby="home-final" className="mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center lg:py-36">
      <svg aria-hidden="true" viewBox="0 0 40 24" className="h-9 w-15 text-clay">
        <path fill="currentColor" d="M12 14a8 8 0 0 1 16 0z" />
        <path stroke="currentColor" strokeWidth="1.2" fill="none" d="M0 14h40M10 20h20" />
      </svg>
      <h2 id="home-final" className="mt-10 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl">
        {t("finalTitle")}
      </h2>
      <BookButton className="mt-12" />
    </section>
  );
}
