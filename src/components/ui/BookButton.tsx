import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { bookingTarget } from "@/config/links";
import { Link } from "@/i18n/navigation";

type BookButtonProps = {
  /** solid: Forest sobre fundo claro · light: Linen sobre fundo escuro ou foto */
  tone?: "solid" | "light";
  className?: string;
};

const tones = {
  solid: "bg-forest text-linen hover:bg-ink-soft",
  light: "bg-linen text-forest hover:bg-paper",
};

/** Botão Reservar: leva ao motor de reservas, se configurado, ou ao formulário de pedido. */
export async function BookButton({ tone = "solid", className = "" }: BookButtonProps) {
  const t = await getTranslations();
  const target = bookingTarget(hotelConfig);
  const classes = `inline-flex min-h-11 items-center justify-center px-6 text-xs font-semibold uppercase tracking-label transition-colors duration-300 ${tones[tone]} ${className}`;

  if (target.kind === "external") {
    return (
      <a href={target.href} target="_blank" rel="noopener" className={classes}>
        {t("Nav.book")}
        <span className="sr-only"> {t("A11y.opensInNewTab")}</span>
      </a>
    );
  }

  return (
    <Link href={target.href} className={classes}>
      {t("Nav.book")}
    </Link>
  );
}
