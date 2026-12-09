"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, type ReactNode } from "react";
import { HONEYPOT_FIELD, STARTED_AT_FIELD } from "@/forms/spam";
import type { FieldError } from "@/forms/validation";

const control =
  "w-full border-0 border-b border-forest/35 bg-transparent px-0 py-3 text-lg text-forest transition-colors placeholder:text-ink-soft/60 focus:border-forest focus:ring-0 aria-invalid:border-error";

type FieldProps = {
  name: string;
  label: string;
  error?: FieldError;
  optional?: boolean;
  className?: string;
  children: (props: { id: string; "aria-invalid"?: true; "aria-describedby"?: string; className: string }) => ReactNode;
};

/** Rótulo + controle + erro. O erro fica ligado ao campo (aria-describedby) e marca o campo como inválido. */
export function Field({ name, label, error, optional = false, className = "", children }: FieldProps) {
  const t = useTranslations("Forms");
  const id = `campo-${name}`;
  const errorId = `${id}-erro`;

  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-label text-ink-soft">
        {label}
        {optional ? <span className="ml-2 font-normal normal-case tracking-normal">({t("optional")})</span> : null}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
        className: control,
      })}
      {error ? (
        <p id={errorId} className="mt-2 text-sm font-medium text-error">
          {t(`errors.${error}`)}
        </p>
      ) : null}
    </div>
  );
}

/** Campos invisíveis do anti-spam: o "website" que só robôs preenchem e a hora em que o formulário abriu. */
export function SpamFields() {
  const t = useTranslations("Forms");
  const startedAt = useRef<HTMLInputElement>(null);
  // Hora marcada só no navegador: no HTML pré-renderizado ela seria a hora do build.
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  return (
    <>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>{t("honeypot")}</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedAt} type="hidden" name={STARTED_AT_FIELD} defaultValue="" />
    </>
  );
}

export function SubmitButton({ pending, label }: { pending: boolean; label: string }) {
  const t = useTranslations("Forms");
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="inline-flex min-h-12 items-center justify-center bg-forest px-8 text-xs font-semibold uppercase tracking-label text-linen transition-colors duration-300 hover:bg-ink-soft disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? t("sending") : label}
    </button>
  );
}

/** Painel de sucesso: substitui o formulário e recebe o foco, para o leitor de tela anunciar. */
export function SuccessPanel({ title, text, demo }: { title: string; text: string; demo?: boolean }) {
  const t = useTranslations("Forms");
  return (
    <div
      role="status"
      tabIndex={-1}
      ref={(node) => node?.focus()}
      className="flex flex-col gap-4 border border-forest/15 bg-paper p-8 outline-none sm:p-12"
    >
      <p className="font-serif text-3xl">{title}</p>
      <p className="text-lg leading-relaxed text-ink-soft">{text}</p>
      {demo ? <p className="mt-2 border-l-2 border-clay pl-4 text-sm leading-relaxed text-ink-soft">{t("demo")}</p> : null}
    </div>
  );
}
