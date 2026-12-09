/** Campo escondido: pessoas não veem nem preenchem; robôs costumam preencher tudo. */
export const HONEYPOT_FIELD = "website";
/** Hora em que o formulário apareceu na tela (preenchida pelo navegador). */
export const STARTED_AT_FIELD = "startedAt";

/** Menos que isso entre abrir e enviar é rápido demais para uma pessoa. */
const MIN_FILL_MS = 3000;

/**
 * Sinais de robô: campo escondido preenchido ou envio rápido demais.
 * Sem JavaScript, o horário não é preenchido; aí só o campo escondido vale.
 */
export function looksLikeSpam(form: FormData, now = Date.now()) {
  if (String(form.get(HONEYPOT_FIELD) ?? "") !== "") return true;
  const startedAt = Number(form.get(STARTED_AT_FIELD));
  return Number.isFinite(startedAt) && startedAt > 0 && now - startedAt < MIN_FILL_MS;
}
