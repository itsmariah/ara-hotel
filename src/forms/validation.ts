import { z } from "zod";

/** Fuso do hotel, para saber que dia é "hoje" ao conferir a data de chegada. */
export const HOTEL_TIME_ZONE = "America/Sao_Paulo";

/** Data de hoje no fuso do hotel, como AAAA-MM-DD (o formato do <input type="date">). */
export function todayInHotel(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: HOTEL_TIME_ZONE }).format(now);
}

/**
 * Códigos de erro devolvidos ao formulário. O texto de cada um fica em messages/*.json (Forms.errors),
 * para o servidor não depender do idioma.
 */
export type FieldError = "required" | "email" | "datePast" | "dateOrder" | "invalid";

const text = (max: number) => z.string().trim().max(max);

export const bookingSchema = z
  .object({
    checkIn: z.iso.date(),
    checkOut: z.iso.date(),
    adults: z.coerce.number().int().min(1).max(10),
    children: z.coerce.number().int().min(0).max(10),
    /** Endereço da categoria, ou vazio para "sem preferência". Conferido contra a configuração na ação. */
    suite: text(60),
    name: text(120).min(2),
    email: z.email().max(200),
    phone: text(40).min(8),
    notes: text(2000),
  })
  .superRefine((data, ctx) => {
    if (data.checkIn < todayInHotel()) {
      ctx.addIssue({ code: "custom", path: ["checkIn"], message: "datePast" });
    }
    if (data.checkOut <= data.checkIn) {
      ctx.addIssue({ code: "custom", path: ["checkOut"], message: "dateOrder" });
    }
  });

export const contactSubjects = ["booking", "events", "press", "other"] as const;

export const contactSchema = z.object({
  name: text(120).min(2),
  email: z.email().max(200),
  phone: text(40),
  subject: z.enum(contactSubjects),
  message: text(5000).min(10),
});

export type BookingData = z.output<typeof bookingSchema>;
export type ContactData = z.output<typeof contactSchema>;

/** Campos opcionais de cada formulário. Os outros, vazios, viram "Preencha este campo." */
export const optionalFields = {
  booking: ["suite", "notes"],
  contact: ["phone"],
} as const;

/**
 * Valida os campos do formulário e devolve os dados ou um erro por campo.
 * Campo obrigatório vazio → "required"; e-mail mal formado → "email"; datas → os códigos do superRefine.
 */
export function validate<S extends z.ZodType>(schema: S, raw: Record<string, string>, optional: readonly string[] = []) {
  const result = schema.safeParse(raw);
  const errors: Record<string, FieldError> = {};

  for (const [field, value] of Object.entries(raw)) {
    if (!optional.includes(field) && value.trim() === "") errors[field] = "required";
  }

  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = String(issue.path[0]);
      if (errors[field]) continue;
      if (issue.code === "custom" && (issue.message === "datePast" || issue.message === "dateOrder")) {
        errors[field] = issue.message;
      } else {
        errors[field] = field === "email" ? "email" : "invalid";
      }
    }
  }

  return Object.keys(errors).length > 0 || !result.success
    ? ({ ok: false, errors } as const)
    : ({ ok: true, data: result.data as z.output<S> } as const);
}
