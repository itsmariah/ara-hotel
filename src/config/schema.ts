import { z } from "zod";

/** Texto opcional: string vazia conta como "não preenchido". */
const optionalText = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().optional(),
);

const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    schema.optional(),
  );

export const hotelSchema = z.object({
  /** Nome da marca. Não é dado do negócio: vem da identidade. */
  name: z.string().min(1),

  legal: z.object({
    companyName: optionalText,
    /** CNPJ com ou sem pontuação: 00.000.000/0000-00 */
    cnpj: optional(z.string().regex(/^\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}$/, "CNPJ inválido")),
  }),

  address: z.object({
    street: optionalText,
    city: optionalText,
    /** Sigla do estado, ex.: CE */
    state: optional(z.string().length(2).toUpperCase()),
    postalCode: optionalText,
    /** Link do mapa (Google Maps, OpenStreetMap…) */
    mapUrl: optional(z.url()),
  }),

  contact: z.object({
    /** Telefone como deve aparecer na tela, ex.: +55 88 0000-0000 */
    phone: optionalText,
    /** Só números, com código do país e DDD, ex.: 5588900000000 */
    whatsapp: optional(z.string().regex(/^\d{12,13}$/, "Use só números, com 55 e DDD")),
    email: optional(z.email()),
    /** Ex.: todos os dias, das 8h às 20h */
    serviceHours: optionalText,
    /** Ex.: em até 24 horas */
    responseTime: optionalText,
    /** Nome do perfil, sem @ */
    instagram: optional(z.string().regex(/^[\w.]+$/, "Use só o nome do perfil, sem @")),
  }),

  booking: z.object({
    /** Link do motor de reservas. Vazio: o botão Reservar leva ao formulário de pedido. */
    engineUrl: optional(z.url()),
    checkIn: optionalText,
    checkOut: optionalText,
  }),

  restaurant: z.object({
    name: optionalText,
  }),
});

export type HotelConfig = z.output<typeof hotelSchema>;
export type HotelConfigInput = z.input<typeof hotelSchema>;
