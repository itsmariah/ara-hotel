import type { HotelConfig } from "./schema";

/** Para onde vai o botão Reservar: o motor de reservas, se houver, ou o formulário de pedido. */
export function bookingTarget(config: HotelConfig) {
  return config.booking.engineUrl
    ? ({ kind: "external", href: config.booking.engineUrl } as const)
    : ({ kind: "internal", href: "/reservar" } as const);
}

export function whatsappHref(number?: string) {
  return number ? `https://wa.me/${number}` : undefined;
}

export function phoneHref(phone?: string) {
  if (!phone) return undefined;
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : undefined;
}

export function instagramHref(handle?: string) {
  return handle ? `https://www.instagram.com/${handle}/` : undefined;
}

/** "Rua X, 10 · Cidade, UF · CEP", só com as partes preenchidas. */
export function formatAddress(address: HotelConfig["address"]) {
  const cityLine = [address.city, address.state].filter(Boolean).join(", ");
  const parts = [address.street, cityLine, address.postalCode].filter(Boolean);
  return parts.length ? parts.join(" · ") : undefined;
}
