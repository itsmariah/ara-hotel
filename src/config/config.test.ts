import { describe, expect, it } from "vitest";
import { hotelSchema, type HotelConfigInput } from "./schema";
import { bookingTarget, formatAddress, phoneHref, whatsappHref } from "./links";

const empty: HotelConfigInput = {
  name: "ARÁ",
  legal: { companyName: "", cnpj: "" },
  address: { street: "", city: "", state: "", postalCode: "", mapUrl: "" },
  contact: { phone: "", whatsapp: "", email: "", serviceHours: "", responseTime: "", instagram: "" },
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
