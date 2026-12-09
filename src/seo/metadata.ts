import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { htmlLang, routing } from "@/i18n/routing";

type PageMetadataInput = {
  /** Caminho da página sem idioma, ex.: /suites */
  path: string;
  title: string;
  description: string;
  /** true: o título vai como está, sem " · ARÁ" no fim (Início). */
  absoluteTitle?: boolean;
};

/**
 * Metadados de uma página: título, descrição, endereço canônico, versões em outros idiomas
 * (hreflang) e Open Graph. O Next não mescla o openGraph do layout com o da página,
 * então os campos comuns (nome do site, idioma, tipo) são repetidos aqui.
 */
export async function pageMetadata({ path, title, description, absoluteTitle = false }: PageMetadataInput): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("Metadata");
  const href = (target: string) => getPathname({ href: path, locale: target });

  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((target) => [htmlLang[target] ?? target, href(target)]),
  );
  languages["x-default"] = href(routing.defaultLocale);

  const fullTitle = absoluteTitle ? title : `${title} · ${t("siteName")}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: href(locale), languages },
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      locale: (htmlLang[locale] ?? locale).replace("-", "_"),
      url: href(locale),
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
