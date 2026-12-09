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
  /** Área em m², só números. */
  areaM2: optionalNumber,
  /** Máximo de hóspedes. */
  maxGuests: optional(z.number().int().positive()),
  /** Como deve aparecer na tela, ex.: Cama king */
  bed: optionalText,
  seaView: z.boolean().default(false),
  bathtub: z.boolean().default(false),
});

/** Experiências. Textos em messages/*.json (Experiences.<key>); aqui, se aparece e os dados de cada uma. */
export const experienceKeys = ["jangada", "cliffWalk", "spa", "yoga", "picnic", "poolSunset"] as const;
export type ExperienceKey = (typeof experienceKeys)[number];

const experience = z.object({
  enabled: z.boolean().default(true),
  /** Ex.: 2 horas */
  duration: optionalText,
  /** Ex.: incluso na diária / à parte */
  condition: optionalText,
  /** Ex.: fácil */
  level: optionalText,
  /** Dias e horários, ex.: todos os dias, às 6h */
  schedule: optionalText,
})
  // prefault: um bloco ausente passa pela validação como {} e ganha os padrões de cada campo.
  .prefault({});

export const hotelSchema = z.object({
  /** Nome da marca. Não é dado do negócio: vem da identidade. */
  name: z.string().min(1),

  legal: z.object({
    companyName: optionalText,
    /** CNPJ com ou sem pontuação: 00.000.000/0000-00 */
    cnpj: optional(z.string().regex(/^\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}$/, "CNPJ inválido")),
    /** E-mail para pedidos sobre dados pessoais (LGPD). Vazio: usa o e-mail de contato. */
    privacyEmail: optional(z.email()),
    /** Data da última revisão da política de privacidade, AAAA-MM-DD. */
    privacyUpdatedAt: z.iso.date(),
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

  /** Itens da lista "Em todas as suítes". Banheira e vista para o mar vêm de cada categoria. */
  amenities: z
    .object({
      linenBed: z.boolean().default(false),
      breakfastIncluded: z.boolean().default(false),
      wifi: z.boolean().default(false),
      airConditioning: z.boolean().default(false),
      petFriendly: z.boolean().default(false),
      accessibleSuite: z.boolean().default(false),
    })
    .prefault({}),

  experiences: z
    .object({
      jangada: experience,
      cliffWalk: experience,
      spa: experience,
      yoga: experience,
      picnic: experience,
      poolSunset: experience,
    } satisfies Record<ExperienceKey, typeof experience>)
    .prefault({}),

  arrival: z.object({
    /** Ex.: Aeroporto de Fortaleza */
    airport: optionalText,
    /** Como deve aparecer na tela, ex.: 2h30 de carro */
    airportDistance: optionalText,
    /** Ex.: pela CE-040, sentido sul, até a placa do hotel */
    carInstructions: optionalText,
    transfer: z.boolean().default(false),
    parking: z.boolean().default(false),
  }),

  booking: z.object({
    /** Link do motor de reservas. Vazio: o botão Reservar leva ao formulário de pedido. */
    engineUrl: optional(z.url()),
    /** Ex.: 14h */
    checkIn: optionalText,
    /** Ex.: 12h */
    checkOut: optionalText,
    cancellationPolicy: optionalText,
    childrenPolicy: optionalText,
    petsPolicy: optionalText,
  }),

  restaurant: z.object({
    name: optionalText,
    /** Ex.: almoço das 12h às 16h, jantar das 19h às 23h */
    hours: optionalText,
    openToNonGuests: z.boolean().default(false),
    breakfastHours: optionalText,
    barHours: optionalText,
    /** Seção "Mesa no deck" (jantar a dois). */
    deckDinner: z.boolean().default(false),
  }),

  /** Respostas das perguntas frequentes que não vêm de outro campo. Vazia: a pergunta não aparece. */
  faq: z
    .object({
      breakfast: optionalText,
      accessibility: optionalText,
      transfer: optionalText,
    })
    .prefault({}),
});

export type HotelConfig = z.output<typeof hotelSchema>;
export type HotelConfigInput = z.input<typeof hotelSchema>;
