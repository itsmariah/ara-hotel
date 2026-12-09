import type { StaticImageData } from "next/image";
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
 * o site mostra um espaço reservado com o arco da marca. Quando a foto existir:
 * salve o arquivo na pasta indicada, importe-o acima e troque o `null` pelo import.
 */
export const photos = {
  heroLandscape,
  heroArchitecture,
  heroExperience,
  facadeGoldenHour,
  suiteOceanBedroom,
  /** public/images/accommodations/suite-garden-living.jpg */
  suiteGardenLiving: null,
  /** public/images/accommodations/villa-private-pool.jpg */
  villaPrivatePool: null,
  jangadaSunset,
  /** public/images/experiences/cliff-walk.jpg */
  cliffWalk: null,
  /** public/images/experiences/spa-treatment-room.jpg */
  spaTreatmentRoom: null,
  /** public/images/experiences/yoga-deck-sunrise.jpg */
  yogaDeckSunrise: null,
  restaurantDusk,
} satisfies Record<string, StaticImageData | null>;

export type PhotoName = keyof typeof photos;
