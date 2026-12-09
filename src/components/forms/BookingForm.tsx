"use client";

import { useTranslations } from "next-intl";
import { useActionState, useSyncExternalStore } from "react";
import { Link } from "@/i18n/navigation";
import { requestBooking } from "@/forms/actions";
import { initialFormState } from "@/forms/state";
import { todayInHotel } from "@/forms/validation";
import { Field, SpamFields, SubmitButton, SuccessPanel } from "./fields";

type BookingFormProps = {
  suites: { slug: string; name: string }[];
  /** E-mail do hotel, para a mensagem de erro sugerir um caminho alternativo. */
  contactEmail?: string;
};

const noSubscribe = () => () => {};

/**
 * Pedido de reserva (mapa do site, 4.8). Formulário nativo com Server Action:
 * funciona antes de o JavaScript carregar; depois dele, mostra erros e sucesso sem recarregar.
 */
export function BookingForm({ suites, contactEmail }: BookingFormProps) {
  const t = useTranslations("Forms");
  const [state, action, pending] = useActionState(requestBooking, initialFormState);
  // A categoria escolhida em "Reservar esta suíte" chega como ?suite=<slug>. Lida só no navegador:
  // com useSearchParams, o formulário teria de ficar num <Suspense> e não apareceria sem JavaScript.
  const preselected = useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).get("suite") ?? "", () => "");
  // Data mínima só no navegador: no HTML pré-renderizado ela ficaria presa ao dia do build.
  const today = useSyncExternalStore(noSubscribe, () => todayInHotel(), () => undefined);

  if (state.status === "success") {
    return (
      <SuccessPanel
        title={t("booking.successTitle")}
        text={t("booking.success", { email: state.email ?? "" })}
        demo={state.demo}
      />
    );
  }

  const errors = state.errors ?? {};
  const value = (field: string, fallback = "") => state.values?.[field] ?? fallback;
  const suiteValue = value("suite", suites.some((suite) => suite.slug === preselected) ? preselected : "");

  return (
    <form action={action} className="relative flex flex-col gap-10">
      {state.status === "invalid" ? (
        <p role="alert" className="border-l-2 border-error pl-4 font-medium text-error">
          {t("errorSummary")}
        </p>
      ) : null}
      {state.status === "error" ? (
        <p role="alert" className="border-l-2 border-error pl-4 font-medium text-error">
          {contactEmail ? t("booking.errorWithEmail", { email: contactEmail }) : t("booking.error")}
        </p>
      ) : null}

      <div className="grid gap-10 sm:grid-cols-2">
        <Field name="checkIn" label={t("booking.checkIn")} error={errors.checkIn}>
          {(props) => <input {...props} name="checkIn" type="date" required min={today} defaultValue={value("checkIn")} />}
        </Field>
        <Field name="checkOut" label={t("booking.checkOut")} error={errors.checkOut}>
          {(props) => <input {...props} name="checkOut" type="date" required min={today} defaultValue={value("checkOut")} />}
        </Field>
        <Field name="adults" label={t("booking.adults")} error={errors.adults}>
          {(props) => (
            <select {...props} name="adults" required defaultValue={value("adults", "2")}>
              {Array.from({ length: 10 }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>{count}</option>
              ))}
            </select>
          )}
        </Field>
        <Field name="children" label={t("booking.children")} error={errors.children}>
          {(props) => (
            <select {...props} name="children" defaultValue={value("children", "0")}>
              {Array.from({ length: 11 }, (_, index) => index).map((count) => (
                <option key={count} value={count}>{count}</option>
              ))}
            </select>
          )}
        </Field>
        <Field name="suite" label={t("booking.suite")} error={errors.suite} className="sm:col-span-2">
          {(props) => (
            // key: troca o valor inicial quando a pessoa chega por "Reservar esta suíte" de outra categoria.
            <select {...props} key={suiteValue} name="suite" defaultValue={suiteValue}>
              <option value="">{t("booking.noPreference")}</option>
              {suites.map((suite) => (
                <option key={suite.slug} value={suite.slug}>{suite.name}</option>
              ))}
            </select>
          )}
        </Field>
        <Field name="name" label={t("booking.name")} error={errors.name} className="sm:col-span-2">
          {(props) => <input {...props} name="name" type="text" required autoComplete="name" minLength={2} maxLength={120} defaultValue={value("name")} />}
        </Field>
        <Field name="email" label={t("booking.email")} error={errors.email}>
          {(props) => <input {...props} name="email" type="email" required autoComplete="email" maxLength={200} defaultValue={value("email")} />}
        </Field>
        <Field name="phone" label={t("booking.phone")} error={errors.phone}>
          {(props) => <input {...props} name="phone" type="tel" required autoComplete="tel" minLength={8} maxLength={40} defaultValue={value("phone")} />}
        </Field>
        <Field name="notes" label={t("booking.notes")} error={errors.notes} optional className="sm:col-span-2">
          {(props) => <textarea {...props} name="notes" rows={4} maxLength={2000} defaultValue={value("notes")} />}
        </Field>
      </div>

      <SpamFields />

      <div className="flex flex-col items-start gap-5">
        <SubmitButton pending={pending} label={t("booking.submit")} />
        <p className="text-sm leading-relaxed text-ink-soft">{t("booking.note")}</p>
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
