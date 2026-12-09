import { describe, expect, it } from "vitest";
import { hotelSchema, type HotelConfigInput } from "./schema";
import { findSuite, sharedAmenities, suiteAmenities } from "./suites";
import { faqItems } from "./faq";

/** Configuração mínima: só os blocos obrigatórios. Os blocos novos vêm dos padrões. */
const minimal: HotelConfigInput = {
  name: "ARÁ",
  legal: { privacyUpdatedAt: "2026-12-09" },
  address: {},
  contact: {},
  suites: { categories: [{ key: "ocean", slug: "suite-mar", seaView: true, bathtub: true }, { key: "garden", slug: "suite-jardim" }] },
  arrival: {},
  booking: {},
  restaurant: {},
};

const parse = (patch: (c: HotelConfigInput) => void = () => {}) => {
  const copy = structuredClone(minimal);
  patch(copy);
  return hotelSchema.parse(copy);
};

describe("padrões da configuração", () => {
  it("liga todas as experiências e desliga comodidades, transfer e mesa no deck", () => {
    const config = parse();
    expect(Object.values(config.experiences).every((item) => item.enabled)).toBe(true);
    expect(Object.values(config.amenities).some(Boolean)).toBe(false);
    expect(config.arrival.transfer).toBe(false);
    expect(config.restaurant.deckDinner).toBe(false);
  });

  it("aceita desligar uma experiência sem repetir os outros campos", () => {
    const config = parse((c) => (c.experiences = { spa: { enabled: false } }));
    expect(config.experiences.spa.enabled).toBe(false);
    expect(config.experiences.yoga.enabled).toBe(true);
  });
});

describe("comodidades", () => {
  it("lista só as gerais ligadas, sem banheira e vista", () => {
    const config = parse((c) => (c.amenities = { wifi: true, petFriendly: true }));
    expect(sharedAmenities(config.amenities)).toEqual(["wifi", "petFriendly"]);
  });

  it("acrescenta banheira e vista só na categoria que tem", () => {
    const config = parse((c) => (c.amenities = { wifi: true }));
    const [ocean, garden] = config.suites.categories;
    expect(suiteAmenities(config.amenities, ocean)).toEqual(["wifi", "bathtub", "seaView"]);
    expect(suiteAmenities(config.amenities, garden)).toEqual(["wifi"]);
  });

  it("encontra a categoria pelo endereço", () => {
    const { categories } = parse().suites;
    expect(findSuite(categories, "suite-jardim")?.key).toBe("garden");
    expect(findSuite(categories, "nao-existe")).toBeUndefined();
  });
});

describe("perguntas frequentes", () => {
  it("não mostra nenhuma pergunta sem respostas", () => {
    expect(faqItems(parse())).toEqual([]);
  });

  it("mostra só as respondidas, na ordem do mapa do site", () => {
    const config = parse((c) => {
      c.booking = { checkOut: "12h", cancellationPolicy: "Grátis até 7 dias antes." };
      c.faq = { breakfast: "Sim." };
    });
    expect(faqItems(config).map((item) => item.key)).toEqual(["checkInOut", "breakfast", "cancellation"]);
    expect(faqItems(config)[0].times).toEqual({ checkIn: undefined, checkOut: "12h" });
  });
});
