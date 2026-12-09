import { describe, expect, it } from "vitest";
import { hotelSchema, type HotelConfigInput } from "./schema";
import { bookingTarget, formatAddress, phoneHref, whatsappHref } from "./links";
import { airportInfo, formatPlace, formatPrice } from "./format";

const empty: HotelConfigInput = {
  name: "ARÁ",
  legal: { companyName: "", cnpj: "", privacyUpdatedAt: "2026-12-09" },
  address: { street: "", city: "", state: "", postalCode: "", mapUrl: "" },
  contact: { phone: "", whatsapp: "", email: "", serviceHours: "", responseTime: "", instagram: "" },
  suites: {
    count: "",
    categories: [
      { key: "garden", slug: "suite-jardim", priceFrom: "" },
      { key: "ocean", slug: "suite-mar", priceFrom: "" },
    ],
  },
  arrival: { airport: "", airportDistance: "" },
  booking: { engineUrl: "", checkIn: "", checkOut: "" },
  restaurant: { name: "" },
};

const withValues = (patch: (c: HotelConfigInput) => void) => {
  const copy = structuredClone(empty);
  patch(copy);
  return copy;
};

describe("hotelSchema", () => {
  it("aceita a configuração vazia e trata campos vazios como não preenchidos", () => {
    const config = hotelSchema.parse(empty);
    expect(config.contact.email).toBeUndefined();
    expect(config.booking.engineUrl).toBeUndefined();
  });

  it("recusa valores em formato errado", () => {
    expect(() => hotelSchema.parse(withValues((c) => (c.contact.email = "contato@")))).toThrow();
    expect(() => hotelSchema.parse(withValues((c) => (c.contact.whatsapp = "+55 (88) 9999-0000")))).toThrow();
    expect(() => hotelSchema.parse(withValues((c) => (c.contact.instagram = "@arahotel")))).toThrow();
    expect(() => hotelSchema.parse(withValues((c) => (c.legal.cnpj = "123")))).toThrow();
    expect(() => hotelSchema.parse(withValues((c) => (c.booking.engineUrl = "reservas")))).toThrow();
  });

  it("trata número de suítes e preços vazios como não preenchidos", () => {
    const config = hotelSchema.parse(empty);
    expect(config.suites.count).toBeUndefined();
    expect(config.suites.categories.map((c) => c.priceFrom)).toEqual([undefined, undefined]);
  });

  it("recusa suítes com dados em formato errado", () => {
    expect(() => hotelSchema.parse(withValues((c) => (c.suites.count = 0)))).toThrow();
    expect(() => hotelSchema.parse(withValues((c) => (c.suites.count = "12")))).toThrow();
    expect(() => hotelSchema.parse(withValues((c) => (c.suites.categories[0].slug = "Suíte Jardim")))).toThrow();
    expect(() => hotelSchema.parse(withValues((c) => (c.suites.categories = [])))).toThrow();
  });

  it("normaliza a sigla do estado para maiúsculas", () => {
    const config = hotelSchema.parse(withValues((c) => (c.address.state = "ce")));
    expect(config.address.state).toBe("CE");
  });
});

describe("links", () => {
  it("leva o Reservar ao formulário quando não há motor de reservas", () => {
    expect(bookingTarget(hotelSchema.parse(empty))).toEqual({ kind: "internal", href: "/reservar" });
  });

  it("leva o Reservar ao motor de reservas quando ele existe", () => {
    const config = hotelSchema.parse(withValues((c) => (c.booking.engineUrl = "https://reservas.exemplo.com")));
    expect(bookingTarget(config)).toEqual({ kind: "external", href: "https://reservas.exemplo.com" });
  });

  it("monta links de telefone e WhatsApp", () => {
    expect(phoneHref("+55 88 0000-0000")).toBe("tel:+558800000000");
    expect(whatsappHref("5588900000000")).toBe("https://wa.me/5588900000000");
    expect(phoneHref(undefined)).toBeUndefined();
  });

  it("monta o endereço só com as partes preenchidas", () => {
    expect(formatAddress({ city: "Cidade", state: "CE" })).toBe("Cidade, CE");
    expect(formatAddress({})).toBeUndefined();
  });
});

describe("format", () => {
  it("formata a diária em reais, sem centavos", () => {
    expect(formatPrice(1800).replace(/\s/g, " ")).toBe("R$ 1.800");
  });

  it("monta a cidade só com as partes preenchidas", () => {
    expect(formatPlace({ city: "Cidade", state: "CE" })).toBe("Cidade, CE");
    expect(formatPlace({ state: "CE" })).toBe("CE");
    expect(formatPlace({})).toBeUndefined();
  });

  it("só mostra o aeroporto com nome e distância preenchidos", () => {
    expect(airportInfo({ airport: "Aeroporto X" })).toBeUndefined();
    expect(airportInfo({ airport: "Aeroporto X", airportDistance: "2h de carro" })).toEqual({
      airport: "Aeroporto X",
      distance: "2h de carro",
    });
  });
});
