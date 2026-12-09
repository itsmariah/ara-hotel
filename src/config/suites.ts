import type { HotelConfig } from "./schema";

type Amenities = HotelConfig["amenities"];
type Suite = HotelConfig["suites"]["categories"][number];

/** Chaves de texto em Amenities.<chave>, com o ícone da marca de cada uma. */
export const amenityIcons = {
  linenBed: "bed",
  breakfastIncluded: "breakfast",
  wifi: "wifi",
  airConditioning: "air-conditioning",
  bathtub: "bathtub",
  seaView: "sea-view",
  petFriendly: "pet-friendly",
  accessibleSuite: "accessibility",
} as const;

export type AmenityKey = keyof typeof amenityIcons;

const sharedOrder = ["linenBed", "breakfastIncluded", "wifi", "airConditioning"] as const;
const policyOrder = ["petFriendly", "accessibleSuite"] as const;

/** "Em todas as suítes": só os itens ligados na configuração. Banheira e vista dependem da categoria. */
export function sharedAmenities(amenities: Amenities): AmenityKey[] {
  return [...sharedOrder, ...policyOrder].filter((key) => amenities[key]);
}

/** Comodidades de uma categoria: as gerais mais banheira e vista para o mar, se ela tiver. */
export function suiteAmenities(amenities: Amenities, suite: Suite): AmenityKey[] {
  return [
    ...sharedOrder.filter((key) => amenities[key]),
    ...(suite.bathtub ? (["bathtub"] as const) : []),
    ...(suite.seaView ? (["seaView"] as const) : []),
    ...policyOrder.filter((key) => amenities[key]),
  ];
}

export function findSuite(categories: Suite[], slug: string) {
  return categories.find((suite) => suite.slug === slug);
}
