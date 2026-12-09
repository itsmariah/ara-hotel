"use server";

import { hotelConfig } from "@/config/hotel";
import { mailConfig, sendMail } from "./mail";
import { looksLikeSpam } from "./spam";
import type { FormState } from "./state";
import { bookingSchema, contactSchema, optionalFields, validate } from "./validation";

const bookingFields = ["checkIn", "checkOut", "adults", "children", "suite", "name", "email", "phone", "notes"] as const;
const contactFields = ["name", "email", "phone", "subject", "message"] as const;

/** Assunto como a equipe do hotel lê no e-mail. */
const subjectLabels = { booking: "Reserva", events: "Eventos", press: "Imprensa", other: "Outro" } as const;

/** Só os campos esperados, como texto. Qualquer outro dado do FormData é ignorado. */
function pick(form: FormData, fields: readonly string[]) {
  return Object.fromEntries(fields.map((field) => [field, String(form.get(field) ?? "")]));
}

/** Envia, ou finge enviar no modo de demonstração. Falha do provedor vira status "error". */
async function deliver(mail: Parameters<typeof sendMail>[1], email: string): Promise<FormState> {
  const config = mailConfig(hotelConfig.contact.email);
  if (!config) return { status: "success", demo: true, email };
  try {
    await sendMail(config, mail);
    return { status: "success", email };
  } catch {
    return { status: "error" };
  }
}

/** Pedido de reserva (/reservar). O hotel recebe por e-mail e responde com a confirmação. */
export async function requestBooking(_prev: FormState, form: FormData): Promise<FormState> {
  const values = pick(form, bookingFields);
  // Robô: responde como se tivesse dado certo, para não ensinar o que foi barrado.
  if (looksLikeSpam(form)) return { status: "success", email: values.email };

  const result = validate(bookingSchema, values, optionalFields.booking);
  if (!result.ok) return { status: "invalid", errors: result.errors, values };

  const data = result.data;
  const suite = hotelConfig.suites.categories.find((item) => item.slug === data.suite);
  if (data.suite && !suite) return { status: "invalid", errors: { suite: "invalid" }, values };

  const lines = [
    `Chegada: ${data.checkIn}`,
    `Saída: ${data.checkOut}`,
    `Hóspedes: ${data.adults} adulto(s), ${data.children} criança(s)`,
    `Suíte: ${suite ? suite.slug : "sem preferência"}`,
    "",
    `Nome: ${data.name}`,
    `E-mail: ${data.email}`,
    `Telefone: ${data.phone}`,
    "",
    "Pedidos especiais:",
    data.notes || "(nenhum)",
  ];

  return deliver(
    { subject: `Pedido de reserva: ${data.name}, ${data.checkIn} a ${data.checkOut}`, text: lines.join("\n"), replyTo: data.email },
    data.email,
  );
}

/** Mensagem do formulário de contato. */
export async function sendContact(_prev: FormState, form: FormData): Promise<FormState> {
  const values = pick(form, contactFields);
  if (looksLikeSpam(form)) return { status: "success", email: values.email };

  const result = validate(contactSchema, values, optionalFields.contact);
  if (!result.ok) return { status: "invalid", errors: result.errors, values };

  const data = result.data;
  const subject = subjectLabels[data.subject];
  const lines = [`Assunto: ${subject}`, `Nome: ${data.name}`, `E-mail: ${data.email}`, `Telefone: ${data.phone || "(não informado)"}`, "", data.message];

  return deliver({ subject: `Contato pelo site (${subject}): ${data.name}`, text: lines.join("\n"), replyTo: data.email }, data.email);
}
