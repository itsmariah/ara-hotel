import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bookingSchema, contactSchema, optionalFields, todayInHotel, validate } from "./validation";
import { looksLikeSpam } from "./spam";

const checkBooking = (raw: Record<string, string>) => validate(bookingSchema, raw, optionalFields.booking);
const checkContact = (raw: Record<string, string>) => validate(contactSchema, raw, optionalFields.contact);

const booking = (patch: Record<string, string> = {}) => ({
  checkIn: "2027-03-10",
  checkOut: "2027-03-14",
  adults: "2",
  children: "0",
  suite: "suite-mar",
  name: "Ana Souza",
  email: "ana@exemplo.com",
  phone: "+55 88 99999-0000",
  notes: "",
  ...patch,
});

describe("data de hoje no fuso do hotel", () => {
  it("usa o fuso de São Paulo, não o UTC", () => {
    // 10/03 às 01h em UTC ainda é 09/03 no Brasil.
    expect(todayInHotel(new Date("2027-03-10T01:00:00Z"))).toBe("2027-03-09");
  });
});

describe("pedido de reserva", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-03-01T15:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  it("aceita um pedido completo, com suíte e pedidos especiais vazios", () => {
    const result = checkBooking(booking({ suite: "", notes: "" }));
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.adults).toBe(2);
  });

  it("marca os obrigatórios vazios com 'required', e não com outro erro", () => {
    const result = checkBooking(booking({ name: "", email: "", checkIn: "" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toMatchObject({ name: "required", email: "required", checkIn: "required" });
  });

  it("exige telefone no pedido de reserva (no contato ele é opcional)", () => {
    const result = checkBooking(booking({ phone: "" }));
    expect(result.ok || result.errors.phone).toBe("required");
  });

  it("recusa e-mail mal formado", () => {
    const result = checkBooking(booking({ email: "ana@" }));
    if (!result.ok) expect(result.errors.email).toBe("email");
    expect(result.ok).toBe(false);
  });

  it("recusa chegada no passado e saída antes da chegada", () => {
    const past = checkBooking(booking({ checkIn: "2027-02-20" }));
    const order = checkBooking(booking({ checkIn: "2027-03-10", checkOut: "2027-03-10" }));
    expect(past.ok || past.errors.checkIn).toBe("datePast");
    expect(order.ok || order.errors.checkOut).toBe("dateOrder");
  });

  it("aceita chegada hoje", () => {
    expect(checkBooking(booking({ checkIn: "2027-03-01", checkOut: "2027-03-02" })).ok).toBe(true);
  });

  it("recusa número de hóspedes fora da faixa", () => {
    expect(checkBooking(booking({ adults: "0" })).ok).toBe(false);
    expect(checkBooking(booking({ children: "11" })).ok).toBe(false);
  });
});

describe("contato", () => {
  const contact = (patch: Record<string, string> = {}) => ({
    name: "Ana Souza",
    email: "ana@exemplo.com",
    phone: "",
    subject: "events",
    message: "Gostaria de saber sobre casamentos.",
    ...patch,
  });

  it("aceita telefone vazio", () => {
    expect(checkContact(contact()).ok).toBe(true);
  });

  it("recusa assunto fora da lista e mensagem curta demais", () => {
    const result = checkContact(contact({ subject: "spam", message: "oi" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toMatchObject({ subject: "invalid", message: "invalid" });
  });
});

describe("anti-spam", () => {
  const form = (fields: Record<string, string>) => {
    const data = new FormData();
    for (const [key, value] of Object.entries(fields)) data.set(key, value);
    return data;
  };

  it("barra quem preenche o campo escondido", () => {
    expect(looksLikeSpam(form({ website: "http://spam" }))).toBe(true);
  });

  it("barra envio rápido demais e deixa passar o normal", () => {
    expect(looksLikeSpam(form({ startedAt: "10000" }), 11000)).toBe(true);
    expect(looksLikeSpam(form({ startedAt: "10000" }), 20000)).toBe(false);
  });

  it("deixa passar quem está sem JavaScript (sem horário)", () => {
    expect(looksLikeSpam(form({ startedAt: "" }))).toBe(false);
  });
});
