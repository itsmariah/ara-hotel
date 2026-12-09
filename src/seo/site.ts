import type { HotelConfig } from "@/config/schema";

/** Endereço público do site, sem barra no fim. Vem de NEXT_PUBLIC_SITE_URL (.env). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export function absoluteUrl(path: string) {
  return `${siteUrl}${path === "/" ? "" : path}` || siteUrl;
}

/**
 * Páginas públicas, na ordem do mapa do site. Fonte do sitemap.
 * /reservar só existe sem motor de reservas (com ele, o proxy leva direto ao motor).
 */
export function sitePaths(config: HotelConfig) {
  return [
    "/",
    "/suites",
    ...config.suites.categories.map((suite) => `/suites/${suite.slug}`),
    "/experiencias",
    "/gastronomia",
    "/o-hotel",
    "/contato",
    ...(config.booking.engineUrl ? [] : ["/reservar"]),
    "/privacidade",
  ];
}
