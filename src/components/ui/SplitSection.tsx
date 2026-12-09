import type { PhotoName } from "@/content/photos";
import { Photo } from "./Photo";

type SplitSectionProps = {
  id: string;
  title: string;
  /** Rótulo pequeno acima do título. */
  label?: string;
  children: React.ReactNode;
  photo: PhotoName;
  /** Foto à direita, para alternar o lado ao longo da página. */
  reverse?: boolean;
  arch?: boolean;
  /** Nível do título: h2 numa seção da página, h3 num item de lista. */
  headingLevel?: 2 | 3;
};

/** Foto de um lado, texto do outro. No celular, a foto vem primeiro. */
export function SplitSection({ id, title, label, children, photo, reverse = false, arch = false, headingLevel = 2 }: SplitSectionProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-24">
      <Photo
        name={photo}
        arch={arch}
        sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 90vw"
        className={`aspect-4/5 w-full ${arch ? "mx-auto max-w-md md:max-w-none" : ""} ${reverse ? "md:order-last" : ""}`}
      />
      <div className="max-w-xl">
        {label ? <p className="mb-5 text-xs font-semibold uppercase tracking-label text-ink-soft">{label}</p> : null}
        <Heading id={id} className="font-serif text-4xl leading-[1.1] text-balance sm:text-5xl">
          {title}
        </Heading>
        <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-ink-soft">{children}</div>
      </div>
    </div>
  );
}
