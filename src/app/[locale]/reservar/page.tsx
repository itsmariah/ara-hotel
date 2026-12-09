import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { hotelConfig } from "@/config/hotel";
import { BookingForm } from "@/components/forms/BookingForm";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("BookingPage");
  return pageMetadata({ path: "/reservar", title: t("metaTitle"), description: t("metaDescription") });
}

/**
 * Pedido de reserva (mapa do site, 4.8). Só aparece sem motor de reservas: com ele,
 * o proxy.ts leva /reservar direto ao motor.
 */
export default async function BookingPage() {
  const t = await getTranslations();
  const { suites, contact } = hotelConfig;
  const options = suites.categories.map((suite) => ({ slug: suite.slug, name: t(`Suites.${suite.key}.name`) }));

  return (
    <>
      <PageHero
        title={t("BookingPage.title")}
        text={contact.responseTime ? t("BookingPage.textWithTime", { time: contact.responseTime }) : t("BookingPage.text")}
      />
      {/* Mesma margem do título, para o formulário alinhar com ele. */}
      <div className="mx-auto max-w-7xl px-6 pb-28 lg:px-10 lg:pb-36">
        <div className="max-w-3xl">
          <BookingForm suites={options} contactEmail={contact.email} />
        </div>
      </div>
    </>
  );
}
