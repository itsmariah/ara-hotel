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
 * Quando a foto existir: salve o arquivo em public/images/<caminho de photoFile>,
 * importe-o acima e troque o `null` pelo import.
 */
export const photos = {
  // hero/
  heroLandscape,
  heroArchitecture,
  heroExperience,

  // architecture/
  facadeGoldenHour,
  cobogoLight: null,

  // accommodations/
  suiteOceanBedroom,
  suiteGardenLiving: null,
  suiteTerraceHammock: null,
  suiteBathroomStone: null,
  suiteDetailMorning: null,
  villaPrivatePool: null,

  // experiences/
  jangadaSunset,
  cliffWalk: null,
  spaTreatmentRoom: null,
  yogaDeckSunrise: null,
  beachPicnic: null,

  // gastronomy/
  restaurantDusk,
  fireKitchen: null,
  breakfastTapioca: null,
  cocktailCaju: null,
  tableBySea: null,

  // details/
  detailCeramics: null,
  detailStrawWeave: null,
} satisfies Record<string, StaticImageData | null>;

export type PhotoName = keyof typeof photos;

/**
 * Arquivo de cada foto, relativo a public/images. Usado onde o site precisa ler o arquivo
 * do disco (imagens de compartilhamento) e como lista do que falta produzir.
 */
export const photoFile: Record<PhotoName, string> = {
  heroLandscape: "hero/hero-01-landscape.jpg",
  heroArchitecture: "hero/hero-02-architecture.jpg",
  heroExperience: "hero/hero-03-experience.jpg",
  facadeGoldenHour: "architecture/facade-golden-hour.jpg",
  cobogoLight: "architecture/cobogo-light.jpg",
  suiteOceanBedroom: "accommodations/suite-ocean-bedroom.jpg",
  suiteGardenLiving: "accommodations/suite-garden-living.jpg",
  suiteTerraceHammock: "accommodations/suite-terrace-hammock.jpg",
  suiteBathroomStone: "accommodations/suite-bathroom-stone.jpg",
  suiteDetailMorning: "accommodations/suite-detail-morning.jpg",
  villaPrivatePool: "accommodations/villa-private-pool.jpg",
  jangadaSunset: "experiences/jangada-sunset.jpg",
  cliffWalk: "experiences/cliff-walk.jpg",
  spaTreatmentRoom: "experiences/spa-treatment-room.jpg",
  yogaDeckSunrise: "experiences/yoga-deck-sunrise.jpg",
  beachPicnic: "experiences/beach-picnic.jpg",
  restaurantDusk: "gastronomy/restaurant-dusk.jpg",
  fireKitchen: "gastronomy/fire-kitchen.jpg",
  breakfastTapioca: "gastronomy/breakfast-tapioca.jpg",
  cocktailCaju: "gastronomy/cocktail-caju.jpg",
  tableBySea: "gastronomy/table-by-the-sea.jpg",
  detailCeramics: "details/detail-ceramics.jpg",
  detailStrawWeave: "details/detail-straw-weave.jpg",
};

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
