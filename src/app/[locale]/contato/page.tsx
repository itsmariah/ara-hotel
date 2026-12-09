import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { hotelConfig } from "@/config/hotel";
import { faqItems } from "@/config/faq";
import { airportInfo, formatPlace } from "@/config/format";
import { formatAddress, phoneHref, whatsappHref } from "@/config/links";
import { ContactForm } from "@/components/forms/ContactForm";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ContactPage");
  const place = formatPlace(hotelConfig.address);
  return pageMetadata({
    path: "/contato",
    title: t("metaTitle"),
    description: place ? t("metaDescriptionPlace", { place }) : t("metaDescription"),
  });
}

type Channel = { icon: IconName; label: string; text: string; href?: string; external?: boolean };

/**
 * Contato (mapa do site, 4.7): canais, formulário, como chegar e perguntas frequentes.
 * Canais, como chegar e perguntas só aparecem com dados preenchidos; o formulário aparece sempre.
 */
export default async function ContactPage() {
  const t = await getTranslations();
  const { contact, address, arrival } = hotelConfig;

  const fullAddress = formatAddress(address);
  const channels = [
    fullAddress && { icon: "location", label: t("ContactPage.address"), text: fullAddress },
    contact.phone && { icon: "phone", label: t("Footer.phone"), text: contact.phone, href: phoneHref(contact.phone) },
    contact.whatsapp && { icon: "message", label: t("Footer.whatsapp"), text: t("Footer.whatsapp"), href: whatsappHref(contact.whatsapp), external: true },
    contact.email && { icon: "mail", label: t("Footer.email"), text: contact.email, href: `mailto:${contact.email}` },
  ].filter(Boolean) as Channel[];

  const airport = airportInfo(arrival);
  const byPlane = [
    airport ? t("ContactPage.airportWithDistance", airport) : arrival.airport && `${arrival.airport}.`,
    arrival.transfer && t("ContactPage.transfer"),
  ].filter(Boolean) as string[];
  const byCar = [arrival.carInstructions, arrival.parking && t("ContactPage.parking")].filter(Boolean) as string[];
  const hasArrival = byPlane.length > 0 || byCar.length > 0 || Boolean(address.mapUrl);

  const faq = faqItems(hotelConfig).map((item) => ({
    question: t(`Faq.${item.key}`),
    answer: item.times
      ? item.times.checkIn && item.times.checkOut
        ? t("Faq.checkInOutAnswer", { checkIn: item.times.checkIn, checkOut: item.times.checkOut })
        : item.times.checkIn
          ? t("Faq.checkInAnswer", { checkIn: item.times.checkIn })
          : t("Faq.checkOutAnswer", { checkOut: item.times.checkOut ?? "" })
      : (item.answer ?? ""),
  }));

  return (
    <>
      <PageHero title={t("ContactPage.title")} text={t("ContactPage.text")} />

      {channels.length > 0 ? (
        <section aria-labelledby="canais" className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
          <h2 id="canais" className="sr-only">{t("ContactPage.channelsTitle")}</h2>
          <ul className="grid gap-px overflow-hidden border border-forest/15 bg-forest/15 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel) => (
              <li key={channel.icon} className="flex flex-col gap-4 bg-linen p-8">
                <Icon name={channel.icon} className="text-foliage" />
                <span className="text-xs font-semibold uppercase tracking-label text-ink-soft">{channel.label}</span>
                {channel.href ? (
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener" } : {})}
                    className="text-lg underline decoration-forest/30 underline-offset-4 transition-colors hover:decoration-forest"
                  >
                    {channel.text}
                    {channel.external ? <span className="sr-only"> {t("A11y.opensInNewTab")}</span> : null}
                  </a>
                ) : (
                  <span className="text-lg">{channel.text}</span>
                )}
              </li>
            ))}
          </ul>
          {contact.serviceHours ? (
            <p className="mt-6 text-ink-soft">{t("ContactPage.serviceHours", { hours: contact.serviceHours })}</p>
          ) : null}
        </section>
      ) : null}

      <section aria-labelledby="formulario" className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="max-w-3xl">
          <h2 id="formulario" className="mb-12 font-serif text-4xl sm:text-5xl">{t("ContactPage.formTitle")}</h2>
          <ContactForm contactEmail={contact.email} responseTime={contact.responseTime} />
        </div>
      </section>

      {hasArrival ? (
        <section id="como-chegar" aria-labelledby="como-chegar-titulo" className="scroll-mt-24 bg-forest text-linen">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[1fr_2fr] lg:px-10 lg:py-32">
            <div className="flex flex-col items-start gap-8">
              <h2 id="como-chegar-titulo" className="font-serif text-4xl sm:text-5xl">{t("ContactPage.arrivalTitle")}</h2>
              {address.mapUrl ? (
                <a
                  href={address.mapUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-3 border border-linen/70 px-6 text-xs font-semibold uppercase tracking-label transition-colors hover:bg-linen hover:text-forest"
                >
                  <Icon name="location" size={20} />
                  {t("ContactPage.openMap")}
                  <span className="sr-only"> {t("A11y.opensInNewTab")}</span>
                </a>
              ) : null}
            </div>
            <div className="grid gap-12 sm:grid-cols-2">
              {byPlane.length > 0 ? (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-label text-sand">{t("ContactPage.byPlane")}</h3>
                  <p className="mt-4 text-lg leading-relaxed">{byPlane.join(" ")}</p>
                </div>
              ) : null}
              {byCar.length > 0 ? (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-label text-sand">{t("ContactPage.byCar")}</h3>
                  <p className="mt-4 text-lg leading-relaxed">{byCar.join(" ")}</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {faq.length > 0 ? (
        <section aria-labelledby="perguntas" className="mx-auto max-w-4xl px-6 py-24 lg:py-32">
          <h2 id="perguntas" className="mb-12 font-serif text-4xl sm:text-5xl">{t("ContactPage.faqTitle")}</h2>
          <FaqList items={faq} />
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
