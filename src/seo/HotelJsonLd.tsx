import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { formatPrice } from "@/config/format";
import { absoluteUrl } from "@/seo/site";

/**
 * Dados estruturados (schema.org/Hotel) para buscadores e assistentes de IA.
 * Só entra o que estiver preenchido na configuração: nada de endereço ou telefone inventado.
 */
export async function HotelJsonLd() {
  const t = await getTranslations("Metadata");
  const { address, contact, suites } = hotelConfig;
  const prices = suites.categories.map((suite) => suite.priceFrom).filter((price): price is number => Boolean(price));
  const hasAddress = address.street || address.city || address.state || address.postalCode;

  const data = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotelConfig.name,
    slogan: t("descriptor"),
    description: t("defaultDescription"),
    url: absoluteUrl("/"),
    image: absoluteUrl("/opengraph-image"),
    logo: absoluteUrl("/brand/logos/png/ara-horizontal-forest@2x.png"),
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        ...(address.street && { streetAddress: address.street }),
        ...(address.city && { addressLocality: address.city }),
        ...(address.state && { addressRegion: address.state }),
        ...(address.postalCode && { postalCode: address.postalCode }),
        addressCountry: "BR",
      },
    }),
    ...(contact.phone && { telephone: contact.phone }),
    ...(contact.email && { email: contact.email }),
    ...(address.mapUrl && { hasMap: address.mapUrl }),
    ...(suites.count && { numberOfRooms: suites.count }),
    ...(prices.length > 0 && { priceRange: `A partir de ${formatPrice(Math.min(...prices))}` }),
    ...(contact.instagram && { sameAs: [`https://www.instagram.com/${contact.instagram}/`] }),
  };

  return (
    <script
      type="application/ld+json"
      // "<" vira \u003c: um texto da configuração não consegue fechar a tag <script>.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
