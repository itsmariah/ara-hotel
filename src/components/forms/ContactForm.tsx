"use client";

import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { Link } from "@/i18n/navigation";
import { sendContact } from "@/forms/actions";
import { initialFormState } from "@/forms/state";
import { contactSubjects } from "@/forms/validation";
import { Field, SpamFields, SubmitButton, SuccessPanel } from "./fields";

type ContactFormProps = {
  contactEmail?: string;
  /** Prazo de resposta da configuração, ex.: "em até 24 horas". */
  responseTime?: string;
};

/** Formulário de contato (mapa do site, 4.7). Mesma estrutura do pedido de reserva. */
export function ContactForm({ contactEmail, responseTime }: ContactFormProps) {
  const t = useTranslations("Forms");
  const [state, action, pending] = useActionState(sendContact, initialFormState);

  if (state.status === "success") {
    return (
      <SuccessPanel
        title={t("contact.successTitle")}
        text={responseTime ? t("contact.successWithTime", { time: responseTime }) : t("contact.success")}
        demo={state.demo}
      />
    );
  }

  const errors = state.errors ?? {};
  const value = (field: string, fallback = "") => state.values?.[field] ?? fallback;

  return (
    <form action={action} className="relative flex flex-col gap-10">
      {state.status === "invalid" ? (
        <p role="alert" className="border-l-2 border-error pl-4 font-medium text-error">
          {t("errorSummary")}
        </p>
      ) : null}
      {state.status === "error" ? (
        <p role="alert" className="border-l-2 border-error pl-4 font-medium text-error">
          {contactEmail ? t("contact.errorWithEmail", { email: contactEmail }) : t("contact.error")}
        </p>
      ) : null}

      <div className="grid gap-10 sm:grid-cols-2">
        <Field name="name" label={t("contact.name")} error={errors.name}>
          {(props) => <input {...props} name="name" type="text" required autoComplete="name" minLength={2} maxLength={120} defaultValue={value("name")} />}
        </Field>
        <Field name="email" label={t("contact.email")} error={errors.email}>
          {(props) => <input {...props} name="email" type="email" required autoComplete="email" maxLength={200} defaultValue={value("email")} />}
        </Field>
        <Field name="phone" label={t("contact.phone")} error={errors.phone} optional>
          {(props) => <input {...props} name="phone" type="tel" autoComplete="tel" maxLength={40} defaultValue={value("phone")} />}
        </Field>
        <Field name="subject" label={t("contact.subject")} error={errors.subject}>
          {(props) => (
            <select {...props} name="subject" required defaultValue={value("subject", "booking")}>
              {contactSubjects.map((subject) => (
                <option key={subject} value={subject}>{t(`contact.subjects.${subject}`)}</option>
              ))}
            </select>
          )}
        </Field>
        <Field name="message" label={t("contact.message")} error={errors.message} className="sm:col-span-2">
          {(props) => <textarea {...props} name="message" rows={6} required minLength={10} maxLength={5000} defaultValue={value("message")} />}
        </Field>
      </div>

      <SpamFields />

      <div className="flex flex-col items-start gap-5">
        <SubmitButton pending={pending} label={t("contact.submit")} />
        <p className="text-sm leading-relaxed text-ink-soft">
          {t("privacyNote")}{" "}
          <Link href="/privacidade" className="underline underline-offset-4">
            {t("privacyLink")}
          </Link>
        </p>
      </div>
    </form>
  );
}
