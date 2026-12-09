import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { photos, type PhotoName } from "@/content/photos";

type PageHeroProps = {
  title: string;
  text?: string;
  /** Foto de fundo. Se não houver (ou ainda não existir), a abertura vira só texto sobre Linen. */
  photo?: PhotoName;
  children?: React.ReactNode;
};

/** Abertura das páginas internas: mais baixa que a da Início, com o título (h1) sobre a foto. */
export async function PageHero({ title, text, photo, children }: PageHeroProps) {
  const t = await getTranslations("Photos");
  const src = photo ? photos[photo] : null;

  if (!src || !photo) {
    return (
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-20 lg:px-10 lg:pb-16 lg:pt-28">
        <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance sm:text-6xl">{title}</h1>
        {text ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{text}</p> : null}
        {children ? <div className="mt-10 flex flex-wrap gap-4">{children}</div> : null}
      </section>
    );
  }

  return (
    <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden">
      <Image
        src={src}
        alt={t(photo)}
        fill
        sizes="100vw"
        placeholder="blur"
        loading="eager"
        fetchPriority="high"
        className="-z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-forest/85 via-forest/25 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-6 pb-16 text-linen lg:px-10 lg:pb-20">
        <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] text-balance sm:text-6xl">{title}</h1>
        {text ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-linen/90">{text}</p> : null}
        {children ? <div className="mt-10 flex flex-wrap gap-4">{children}</div> : null}
      </div>
    </section>
  );
}
