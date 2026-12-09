import Image from "next/image";
import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { formatAddress, instagramHref, phoneHref, whatsappHref } from "@/config/links";
import { mainNav } from "@/config/navigation";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";

/** Ano do copyright: calculado no build e renovado uma vez por dia. */
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

type ContactItem = { icon: IconName; label: string; text: string; href?: string; external?: boolean };

export async function SiteFooter() {
  const t = await getTranslations();
  const year = await getCurrentYear();
  const { contact, address, legal } = hotelConfig;

  const contactItems = [
    contact.phone && { icon: "phone", label: t("Footer.phone"), text: contact.phone, href: phoneHref(contact.phone) },
    contact.whatsapp && { icon: "message", label: t("Footer.whatsapp"), text: t("Footer.whatsapp"), href: whatsappHref(contact.whatsapp), external: true },
    contact.email && { icon: "mail", label: t("Footer.email"), text: contact.email, href: `mailto:${contact.email}` },
  ].filter(Boolean) as ContactItem[];

  const fullAddress = formatAddress(address);
  const instagram = instagramHref(contact.instagram);
  const legalLine = [legal.companyName, legal.cnpj && t("Footer.cnpj", { cnpj: legal.cnpj })].filter(Boolean).join(" · ");

  return (
    <footer className="bg-forest pb-24 text-linen lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <Image
            src="/brand/logos/ara-institutional-linen.svg"
            alt={`${t("Metadata.siteName")}, ${t("Metadata.descriptor")}. ${t("Footer.slogan")}`}
            width={150}
            height={227}
            unoptimized
          />
        </div>

        <nav aria-label={t("A11y.footerNav")}>
          <ul className="flex flex-col gap-3 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sand transition-colors hover:text-linen">
                  {t(`Nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {contactItems.length > 0 || fullAddress ? (
          <div className="flex flex-col gap-4 text-sm">
            <h2 className="text-xs font-semibold uppercase tracking-label">{t("Footer.contactTitle")}</h2>
            <ul className="flex flex-col gap-3">
              {contactItems.map((item) => (
                <li key={item.icon}>
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener" } : {})}
                    className="inline-flex items-center gap-3 text-sand transition-colors hover:text-linen"
                  >
                    <Icon name={item.icon} size={20} />
                    <span>
                      {item.text}
                      {item.external ? <span className="sr-only"> {t("A11y.opensInNewTab")}</span> : null}
                    </span>
                  </a>
                </li>
              ))}
              {fullAddress ? (
                <li className="flex items-start gap-3 text-sand">
                  <Icon name="location" size={20} className="shrink-0" />
                  {address.mapUrl ? (
                    <a href={address.mapUrl} target="_blank" rel="noopener" className="transition-colors hover:text-linen">
                      {fullAddress}
                      <span className="sr-only"> {t("A11y.opensInNewTab")}</span>
                    </a>
                  ) : (
                    <span>{fullAddress}</span>
                  )}
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}

        {instagram ? (
          <div className="flex flex-col gap-4 text-sm">
            <h2 className="text-xs font-semibold uppercase tracking-label">{t("Footer.followTitle")}</h2>
            <a href={instagram} target="_blank" rel="noopener" className="text-sand transition-colors hover:text-linen">
              {t("Footer.instagram")} @{contact.instagram}
              <span className="sr-only"> {t("A11y.opensInNewTab")}</span>
            </a>
          </div>
        ) : null}
      </div>

      <div className="border-t border-linen/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-sand sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>
            {t("Footer.copyright", { year })}
            {legalLine ? <span> · {legalLine}</span> : null}
          </p>
          <Link href="/privacidade" className="transition-colors hover:text-linen">
            {t("Nav.privacy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
