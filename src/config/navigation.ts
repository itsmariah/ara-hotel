/** Itens do menu principal, na ordem do mapa do site. `key` aponta para o texto em messages/*.json (Nav). */
export const mainNav = [
  { href: "/suites", key: "suites" },
  { href: "/experiencias", key: "experiences" },
  { href: "/gastronomia", key: "gastronomy" },
  { href: "/o-hotel", key: "hotel" },
  { href: "/contato", key: "contact" },
] as const;

export type NavKey = (typeof mainNav)[number]["key"];
