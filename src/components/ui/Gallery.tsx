"use client";

import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Icon } from "./Icon";

type GalleryProps = {
  photos: { src: StaticImageData; alt: string }[];
};

/**
 * Uma foto por vez, com setas. As fotos ficam empilhadas e só a atual aparece (fade),
 * para a troca ser instantânea depois da primeira carga.
 */
export function Gallery({ photos }: GalleryProps) {
  // Os rótulos vêm de A11y, que o layout já entrega aos componentes do navegador.
  const t = useTranslations("A11y");
  const [current, setCurrent] = useState(0);
  const total = photos.length;
  const go = (step: number) => setCurrent((index) => (index + step + total) % total);

  return (
    <section aria-roledescription="carrossel" aria-label={t("gallery")}>
      <div className="relative aspect-3/2 overflow-hidden bg-sand/45">
        {photos.map((photo, index) => (
          <Image
            key={photo.src.src}
            src={photo.src}
            alt={photo.alt}
            aria-hidden={index === current ? undefined : true}
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            placeholder="blur"
            className={`object-cover transition-opacity duration-700 ease-calm ${index === current ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between gap-6">
        <p aria-live="polite" className="text-sm font-medium text-ink-soft">
          {t("photoCount", { current: current + 1, total })}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t("previousPhoto")}
            className="inline-flex size-11 items-center justify-center rounded-full border border-forest/40 transition-colors hover:bg-forest hover:text-linen"
          >
            <Icon name="arrow-left" size={20} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t("nextPhoto")}
            className="inline-flex size-11 items-center justify-center rounded-full border border-forest/40 transition-colors hover:bg-forest hover:text-linen"
          >
            <Icon name="arrow-right" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
