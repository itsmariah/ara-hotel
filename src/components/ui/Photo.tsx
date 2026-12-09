import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { photos, type PhotoName } from "@/content/photos";

type PhotoProps = {
  name: PhotoName;
  /** Largura que a foto ocupa na tela, para o navegador baixar o tamanho certo. */
  sizes: string;
  /** Formato e tamanho do quadro (ex.: "aspect-4/5"). A foto preenche e é recortada. */
  className?: string;
  /** Recorta o topo em arco, como a janela dos pavilhões. */
  arch?: boolean;
  /** Aproxima a foto quando o card pai (classe `group`) recebe o mouse. */
  zoomOnHover?: boolean;
};

/**
 * Foto do site. Se a foto ainda não existe (null em content/photos.ts), mostra um espaço
 * reservado em Sand com o contorno do arco, sem texto: o card ao lado já diz o que é.
 */
export async function Photo({ name, sizes, className = "", arch = false, zoomOnHover = false }: PhotoProps) {
  const t = await getTranslations("Photos");
  const src = photos[name];
  // rounded-t-full num quadro mais alto que largo vira um semicírculo perfeito: o arco da marca.
  const frame = `relative overflow-hidden ${arch ? "rounded-t-full" : ""} ${className}`;

  if (!src) {
    return (
      <div aria-hidden="true" className={`${frame} flex items-center justify-center bg-sand/45`}>
        <svg viewBox="0 0 100 140" className="h-2/5 max-h-40 text-clay" fill="none">
          <path stroke="currentColor" strokeWidth="1.5" d="M1 140V50a49 49 0 0 1 98 0v90" />
          <path stroke="currentColor" strokeWidth="1.5" d="M28 98a22 22 0 0 1 44 0z" fill="currentColor" fillOpacity="0.25" />
          <path stroke="currentColor" strokeWidth="1.5" d="M14 98h72" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`${frame} bg-sand/45`}>
      <Image
        src={src}
        alt={t(name)}
        fill
        sizes={sizes}
        placeholder="blur"
        className={`object-cover ${zoomOnHover ? "transition-transform duration-1000 ease-calm group-hover:scale-[1.04]" : ""}`}
      />
    </div>
  );
}
