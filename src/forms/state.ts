import type { FieldError } from "./validation";

/** O que a ação devolve ao formulário. Só o que a tela precisa: nada de dados internos. */
export type FormState = {
  status: "idle" | "invalid" | "success" | "error";
  /** Erro por campo (código; o texto vem de Forms.errors). */
  errors?: Record<string, FieldError>;
  /** Valores enviados, para o formulário voltar preenchido quando há erro. */
  values?: Record<string, string>;
  /** true: sem Resend configurado, nada foi enviado. */
  demo?: boolean;
  /** E-mail informado, para a mensagem de sucesso. */
  email?: string;
};

export const initialFormState: FormState = { status: "idle" };
