import { getTranslations } from "next-intl/server";
import { BookButton } from "./BookButton";

type CtaBandProps = {
  /** Padrão: "Reserve seus dias fora do tempo." */
  title?: string;
  /** Botões. Padrão: só o Reservar. */
  children?: React.ReactNode;
};

/** Chamada final das páginas: o sol pousado no horizonte, o convite e os botões. */
export async function CtaBand({ title, children }: CtaBandProps) {
  const t = await getTranslations("Common");

  return (
    <section aria-labelledby="cta-title" className="mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center lg:py-36">
      <svg aria-hidden="true" viewBox="0 0 40 24" className="h-9 w-15 text-clay">
        <path fill="currentColor" d="M12 14a8 8 0 0 1 16 0z" />
        <path stroke="currentColor" strokeWidth="1.2" fill="none" d="M0 14h40M10 20h20" />
      </svg>
      <h2 id="cta-title" className="mt-10 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl">
        {title ?? t("finalTitle")}
      </h2>
      <div className="mt-12 flex flex-wrap justify-center gap-4">{children ?? <BookButton />}</div>
    </section>
  );
}
