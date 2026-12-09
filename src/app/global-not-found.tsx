import type { Metadata } from "next";
import Image from "next/image";
import NextLink from "next/link";
import { getTranslations } from "next-intl/server";
import { htmlLang, routing } from "@/i18n/routing";
import { NotFoundContent } from "@/components/NotFoundContent";
import { fontVariables } from "./fonts";
import "./globals.css";

/**
 * 404 para endereços que não existem em nenhuma rota.
 * Fica fora do layout do site, então traz a própria assinatura e usa o idioma padrão.
 */
const locale = routing.defaultLocale;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "NotFound" });
  return { title: t("title"), robots: { index: false } };
}

export default async function GlobalNotFound() {
  const t = await getTranslations({ locale });

  return (
    <html lang={htmlLang[locale]} className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <header className="border-b border-sand/70">
          <div className="mx-auto flex h-20 max-w-7xl items-center px-6 lg:px-10">
            <NextLink href="/" aria-label={t("A11y.home")}>
              <Image src="/brand/logos/ara-horizontal-forest.svg" alt="" width={168} height={50} unoptimized />
            </NextLink>
          </div>
        </header>
        <main className="flex-1">
          <NotFoundContent title={t("NotFound.title")} text={t("NotFound.text")} back={t("NotFound.back")} homeHref="/" />
        </main>
      </body>
    </html>
  );
}
