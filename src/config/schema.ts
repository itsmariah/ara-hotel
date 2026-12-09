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

/** Número opcional: string vazia conta como "não preenchido". */
const optionalNumber = optional(z.number().positive());

/** Categorias de suíte. Nome e textos ficam em messages/*.json (Suites.<key>); aqui só os dados. */
export const suiteKeys = ["garden", "ocean", "villa"] as const;
export type SuiteKey = (typeof suiteKeys)[number];

const suiteCategory = z.object({
  key: z.enum(suiteKeys),
  /** Endereço da página da categoria: /suites/<slug> */
  slug: z.string().regex(/^[a-z0-9-]+$/, "Use só letras minúsculas, números e hífen"),
  /** Diária "a partir de", em reais, só números. Vazio: o preço não aparece. */
  priceFrom: optionalNumber,
});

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

  suites: z.object({
    /** Total de suítes do hotel. Vazio: o texto fala das suítes sem dizer quantas. */
    count: optional(z.number().int().positive()),
    /** Na ordem em que aparecem no site. */
    categories: z.array(suiteCategory).min(1),
  }),

  arrival: z.object({
    /** Ex.: Aeroporto de Fortaleza */
    airport: optionalText,
    /** Como deve aparecer na tela, ex.: 2h30 de carro */
    airportDistance: optionalText,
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
