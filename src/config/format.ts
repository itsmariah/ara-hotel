import type { HotelConfig } from "./schema";

/** Diária em reais, sem centavos: 1800 → "R$ 1.800". */
export function formatPrice(value: number, locale = "pt-BR") {
  return new Intl.NumberFormat(locale, { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);
}

/** "Cidade, UF", só com as partes preenchidas. */
export function formatPlace(address: HotelConfig["address"]) {
  const place = [address.city, address.state].filter(Boolean).join(", ");
  return place || undefined;
}

/** Distância até o aeroporto: só aparece com os dois campos preenchidos. */
export function airportInfo(arrival: Pick<HotelConfig["arrival"], "airport" | "airportDistance">) {
  return arrival.airport && arrival.airportDistance
    ? { airport: arrival.airport, distance: arrival.airportDistance }
    : undefined;
}
