import type { StaticImageData } from "next/image";
import type { ExperienceKey, SuiteKey } from "@/config/schema";
import heroLandscape from "../../public/images/hero/hero-01-landscape.jpg";
import heroArchitecture from "../../public/images/hero/hero-02-architecture.jpg";
import heroExperience from "../../public/images/hero/hero-03-experience.jpg";
import facadeGoldenHour from "../../public/images/architecture/facade-golden-hour.jpg";
import suiteOceanBedroom from "../../public/images/accommodations/suite-ocean-bedroom.jpg";
import jangadaSunset from "../../public/images/experiences/jangada-sunset.jpg";
import restaurantDusk from "../../public/images/gastronomy/restaurant-dusk.jpg";

/**
 * Fotos do site. O texto alternativo de cada uma fica em messages/*.json (Photos.<nome>).
 *
 * `null` = foto ainda não produzida (lista em docs/guia-de-fotografia.md). No lugar dela,
 * o site mostra um espaço reservado com o arco da marca; numa galeria, ela é pulada.
 * Quando a foto existir: salve o arquivo no caminho do comentário, importe-o acima
 * e troque o `null` pelo import.
 */
export const photos = {
  // hero/
  heroLandscape,
  heroArchitecture,
  heroExperience,

  // architecture/
  facadeGoldenHour,
  /** public/images/architecture/cobogo-light.jpg */
  cobogoLight: null,

  // accommodations/
  suiteOceanBedroom,
  /** public/images/accommodations/suite-garden-living.jpg */
  suiteGardenLiving: null,
  /** public/images/accommodations/suite-terrace-hammock.jpg */
  suiteTerraceHammock: null,
  /** public/images/accommodations/suite-bathroom-stone.jpg */
  suiteBathroomStone: null,
  /** public/images/accommodations/suite-detail-morning.jpg */
  suiteDetailMorning: null,
  /** public/images/accommodations/villa-private-pool.jpg */
  villaPrivatePool: null,

  // experiences/
  jangadaSunset,
  /** public/images/experiences/cliff-walk.jpg */
  cliffWalk: null,
  /** public/images/experiences/spa-treatment-room.jpg */
  spaTreatmentRoom: null,
  /** public/images/experiences/yoga-deck-sunrise.jpg */
  yogaDeckSunrise: null,
  /** public/images/experiences/beach-picnic.jpg */
  beachPicnic: null,

  // gastronomy/
  restaurantDusk,
  /** public/images/gastronomy/fire-kitchen.jpg */
  fireKitchen: null,
  /** public/images/gastronomy/breakfast-tapioca.jpg */
  breakfastTapioca: null,
  /** public/images/gastronomy/cocktail-caju.jpg */
  cocktailCaju: null,
  /** public/images/gastronomy/table-by-the-sea.jpg */
  tableBySea: null,

  // details/
  /** public/images/details/detail-ceramics.jpg */
  detailCeramics: null,
  /** public/images/details/detail-straw-weave.jpg */
  detailStrawWeave: null,
} satisfies Record<string, StaticImageData | null>;

export type PhotoName = keyof typeof photos;

/** Foto principal de cada categoria: card, abertura da página da categoria e faixa em /suites. */
export const suiteCover: Record<SuiteKey, PhotoName> = {
  garden: "suiteGardenLiving",
  ocean: "suiteOceanBedroom",
  villa: "villaPrivatePool",
};

/** Foto de cada experiência. O pôr do sol na piscina usa a terceira foto da abertura, que é essa cena. */
export const experiencePhoto: Record<ExperienceKey, PhotoName> = {
  jangada: "jangadaSunset",
  cliffWalk: "cliffWalk",
  spa: "spaTreatmentRoom",
  yoga: "yogaDeckSunrise",
  picnic: "beachPicnic",
  poolSunset: "heroExperience",
};

/** Galeria de cada categoria (3 a 6 fotos). Só entram as que existem; com menos de 2, a galeria some. */
export const suiteGallery: Record<SuiteKey, PhotoName[]> = {
  garden: ["suiteGardenLiving", "suiteTerraceHammock", "suiteDetailMorning"],
  ocean: ["suiteOceanBedroom", "suiteBathroomStone", "suiteDetailMorning"],
  villa: ["villaPrivatePool", "suiteBathroomStone", "suiteDetailMorning"],
};

/** Só as fotos que já existem, na ordem dada. */
export function existingPhotos(names: PhotoName[]) {
  return names.flatMap((name) => {
    const src = photos[name];
    return src ? [{ name, src }] : [];
  });
}
