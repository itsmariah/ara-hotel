import Image from "next/image";
import NextLink from "next/link";

type NotFoundContentProps = {
  title: string;
  text: string;
  back: string;
  /** Endereço do início no idioma da página. */
  homeHref: string;
};

/** Conteúdo da página 404, usado tanto dentro do site quanto na 404 global. */
export function NotFoundContent({ title, text, back, homeHref }: NotFoundContentProps) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center lg:py-40">
      <Image src="/brand/elements/ara-sun-mark-forest.svg" alt="" width={72} height={43} unoptimized />
      <h1 className="mt-10 font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg text-ink-soft">{text}</p>
      <NextLink
        href={homeHref}
        className="mt-10 inline-flex min-h-11 items-center bg-forest px-6 text-xs font-semibold uppercase tracking-label text-linen transition-colors hover:bg-ink-soft"
      >
        {back}
      </NextLink>
    </section>
  );
}
