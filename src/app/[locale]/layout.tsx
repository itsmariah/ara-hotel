import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { htmlLang, routing } from "@/i18n/routing";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { fontVariables } from "../fonts";
import "../globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  const locale = await getLocale();

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("defaultTitle"), template: `%s · ${t("siteName")}` },
    description: t("defaultDescription"),
    applicationName: t("siteName"),
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      locale: htmlLang[locale]?.replace("-", "_"),
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#192A25",
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const t = await getTranslations("A11y");
  // Só os textos que componentes do navegador podem precisar; o resto fica no servidor.
  const { A11y, Nav, Forms } = await getMessages();

  return (
    <html lang={htmlLang[locale] ?? locale} className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider messages={{ A11y, Nav, Forms }}>
          <a
            href="#conteudo"
            className="sr-only z-50 bg-forest px-4 py-3 text-sm text-linen focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {t("skipToContent")}
          </a>
          <SiteHeader />
          <main id="conteudo" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileBookBar />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
