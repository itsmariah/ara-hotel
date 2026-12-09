import { getTranslations } from "next-intl/server";
import { formatPrice } from "@/config/format";
import type { HotelConfig } from "@/config/schema";
import { suiteCover } from "@/content/photos";
import { Link } from "@/i18n/navigation";
import { Photo } from "@/components/ui/Photo";

type SuiteCardProps = {
  suite: HotelConfig["suites"]["categories"][number];
  className?: string;
};

/** Card de categoria: foto em arco, nome (o link cobre o card inteiro), linha curta e preço opcional. */
export async function SuiteCard({ suite, className = "" }: SuiteCardProps) {
  const t = await getTranslations();

  return (
    <article className={`group relative flex flex-col ${className}`}>
      <Photo
        name={suiteCover[suite.key]}
        arch
        zoomOnHover
        sizes="(min-width: 1280px) 384px, (min-width: 768px) 30vw, 80vw"
        className="aspect-4/5"
      />
      <h3 className="mt-7 font-serif text-3xl">
        {/* O link cobre o card inteiro (::after), mas só o nome é lido como texto do link. */}
        <Link href={`/suites/${suite.slug}`} className="after:absolute after:inset-0">
          {t(`Suites.${suite.key}.name`)}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed text-ink-soft">{t(`Suites.${suite.key}.line`)}</p>
      {suite.priceFrom ? (
        <p className="mt-4 text-sm font-medium">{t("Common.priceFrom", { price: formatPrice(suite.priceFrom) })}</p>
      ) : null}
    </article>
  );
}

/** Lista de cards: faixa com rolagem lateral no celular, grade do tablet em diante. */
export async function SuiteCardList({ suites }: { suites: SuiteCardProps["suite"][] }) {
  return (
    <ul className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
      {suites.map((suite) => (
        <li key={suite.key} className="w-[78%] shrink-0 snap-start md:w-auto">
          <SuiteCard suite={suite} />
        </li>
      ))}
    </ul>
  );
}
