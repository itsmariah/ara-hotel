import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { pageMetadata } from "@/seo/metadata";
import { hotelConfig } from "@/config/hotel";
import { formatAddress } from "@/config/links";
import { htmlLang } from "@/i18n/routing";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("PrivacyPage");
  return pageMetadata({ path: "/privacidade", title: t("metaTitle"), description: t("metaDescription") });
}

/**
 * Política de privacidade (LGPD). Descreve o que os formulários coletam de fato.
 * Os dados da empresa vêm da configuração. Antes de publicar para um hotel real, revisar com um advogado.
 */
export default async function PrivacyPage() {
  const t = await getTranslations("PrivacyPage");
  const locale = await getLocale();
  const { legal, address, contact, name } = hotelConfig;
  const fullAddress = formatAddress(address);
  const privacyEmail = legal.privacyEmail ?? contact.email;
  // Meio-dia UTC: a data não "volta um dia" em fusos a oeste de Greenwich.
  const updated = new Intl.DateTimeFormat(htmlLang[locale] ?? locale, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${legal.privacyUpdatedAt}T12:00:00Z`),
  );

  const sections: { id: string; title: string; paragraphs: (string | false | undefined)[] }[] = [
    {
      id: "responsavel",
      title: t("controllerTitle"),
      paragraphs: [
        [
          t("controller", { name: legal.companyName ?? name }),
          legal.cnpj && t("controllerCnpj", { cnpj: legal.cnpj }),
          fullAddress && t("controllerAddress", { address: fullAddress }),
        ].filter(Boolean).join(" "),
      ],
    },
    { id: "dados", title: t("dataTitle"), paragraphs: [t("dataBooking"), t("dataContact"), t("dataNot")] },
    { id: "uso", title: t("useTitle"), paragraphs: [t("use")] },
    { id: "base-legal", title: t("legalTitle"), paragraphs: [t("legal")] },
    { id: "compartilhamento", title: t("sharingTitle"), paragraphs: [t("sharing")] },
    { id: "prazo", title: t("retentionTitle"), paragraphs: [t("retention")] },
    { id: "cookies", title: t("cookiesTitle"), paragraphs: [t("cookies")] },
    {
      id: "direitos",
      title: t("rightsTitle"),
      paragraphs: [
        `${t("rights")} ${privacyEmail ? t("rightsEmail", { email: privacyEmail }) : t("rightsContact")}`,
        t("rightsAnpd"),
      ],
    },
  ];

  return (
    <>
      <PageHero title={t("title")} text={t("text")} />
      <div className="mx-auto max-w-7xl px-6 pb-28 lg:px-10 lg:pb-36">
        <div className="max-w-3xl">
        <p className="text-sm text-ink-soft">{t("updated", { date: updated })}</p>
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id} className="mt-14">
            <h2 id={section.id} className="font-serif text-3xl">{section.title}</h2>
            {section.paragraphs.filter(Boolean).map((paragraph) => (
              <p key={paragraph as string} className="mt-4 text-lg leading-relaxed text-ink-soft">{paragraph}</p>
            ))}
          </section>
        ))}
        </div>
      </div>
    </>
  );
}
