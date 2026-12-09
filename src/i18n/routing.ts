import { defineRouting } from "next-intl/routing";

/**
 * Idiomas do site. Português na raiz (/suites); os demais com prefixo (/en/suites).
 * Para ligar o inglês: acrescente "en" em `locales` e crie src/messages/en.json.
 */
export const routing = defineRouting({
  locales: ["pt"],
  defaultLocale: "pt",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

/** Valor do atributo lang e de og:locale para cada idioma. */
export const htmlLang: Record<string, string> = {
  pt: "pt-BR",
  en: "en",
};
