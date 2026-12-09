import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { airportInfo, formatPlace } from "@/config/format";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/** 6. Localização: fundo Forest com o padrão Horizonte. Cidade e aeroporto só aparecem se preenchidos. */
export async function Location() {
  const t = await getTranslations("Home");
  const place = formatPlace(hotelConfig.address);
  const airport = airportInfo(hotelConfig.arrival);
  const line = [place, airport && t("airport", airport)].filter(Boolean).join(" · ");

  return (
    <section aria-labelledby="home-location" className="relative isolate overflow-hidden bg-forest text-linen">
      {/* Padrão Horizonte em Linen, bem apagado: linhas que se espaçam como o mar visto do alto. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[url(/brand/patterns/ara-pattern-horizonte-linen.svg)] bg-size-[40px_48px] opacity-[0.12]"
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-28 text-center lg:px-10 lg:py-36">
        <SectionHeading id="home-location" title={t("locationTitle")} align="center" tone="light" />
        {line ? (
          <p className="mt-6 inline-flex items-center gap-3 text-lg text-sand">
            <Icon name="location" size={20} className="shrink-0" />
            {line}
          </p>
        ) : null}
        <TextLink href="/contato#como-chegar" tone="light" className="mt-10">
          {t("locationLink")}
        </TextLink>
      </div>
    </section>
  );
}
