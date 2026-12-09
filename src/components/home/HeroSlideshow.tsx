"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";

type Slide = { src: StaticImageData; alt: string };

type HeroSlideshowProps = {
  slides: Slide[];
  pauseLabel: string;
  playLabel: string;
  /** Tempo de cada foto, em milissegundos. */
  interval?: number;
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** Quem pediu menos movimento ao sistema vê só a primeira foto, parada. No servidor, parte parado. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );
}

/**
 * Fotos da abertura em troca lenta, com fade. Movimento automático por mais de 5 s precisa
 * de um jeito de parar (WCAG 2.2.2): o botão de pausa fica no canto da foto.
 */
export function HeroSlideshow({ slides, pauseLabel, playLabel, interval = 7000 }: HeroSlideshowProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = !reducedMotion && !paused && slides.length > 1;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % slides.length), interval);
    return () => window.clearInterval(timer);
  }, [running, interval, slides.length]);

  return (
    <>
      <div className="absolute inset-0 -z-10">
        {slides.map((slide, index) => {
          const visible = index === current;
          return (
            <Image
              key={slide.src.src}
              src={slide.src}
              alt={slide.alt}
              aria-hidden={visible ? undefined : true}
              fill
              sizes="100vw"
              placeholder={index === 0 ? "blur" : "empty"}
              // A primeira é a maior imagem da página (LCP): carrega antes de tudo. As outras esperam.
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              className={`object-cover transition-[opacity,scale] duration-[2400ms] ease-in-out ${
                visible ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
              }`}
            />
          );
        })}
      </div>

      {slides.length > 1 && !reducedMotion ? (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? playLabel : pauseLabel}
          className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full border border-linen/60 bg-forest/30 text-linen backdrop-blur-sm transition-colors hover:bg-forest/60 lg:bottom-10 lg:right-10 lg:top-auto"
        >
          <Icon name={paused ? "play" : "pause"} size={20} />
        </button>
      ) : null}
    </>
  );
}
