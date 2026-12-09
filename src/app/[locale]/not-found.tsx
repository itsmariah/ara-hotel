import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { NotFoundContent } from "@/components/NotFoundContent";

/** 404 dentro do site (quando uma página chama notFound(), ex.: categoria de suíte que não existe). */
export default async function NotFound() {
  const t = await getTranslations("NotFound");
  const locale = await getLocale();

  return (
    <NotFoundContent
      title={t("title")}
      text={t("text")}
      back={t("back")}
      homeHref={getPathname({ href: "/", locale })}
    />
  );
}
