import type { HotelConfig } from "./schema";

export type FaqKey = "checkInOut" | "breakfast" | "children" | "pets" | "accessibility" | "transfer" | "cancellation";

/**
 * Perguntas frequentes com resposta preenchida, na ordem do mapa do site (4.7).
 * `answer` é o texto pronto; para check-in/out, `times` diz qual frase montar.
 */
export function faqItems(config: HotelConfig) {
  const { booking, faq } = config;
  const items: { key: FaqKey; answer?: string; times?: { checkIn?: string; checkOut?: string } }[] = [
    { key: "checkInOut", times: booking.checkIn || booking.checkOut ? { checkIn: booking.checkIn, checkOut: booking.checkOut } : undefined },
    { key: "breakfast", answer: faq.breakfast },
    { key: "children", answer: booking.childrenPolicy },
    { key: "pets", answer: booking.petsPolicy },
    { key: "accessibility", answer: faq.accessibility },
    { key: "transfer", answer: faq.transfer },
    { key: "cancellation", answer: booking.cancellationPolicy },
  ];
  return items.filter((item) => item.answer || item.times);
}
