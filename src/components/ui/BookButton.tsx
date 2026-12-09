import { getTranslations } from "next-intl/server";
import { hotelConfig } from "@/config/hotel";
import { bookingTarget } from "@/config/links";
import { Link } from "@/i18n/navigation";

type BookButtonProps = {
  /** solid: Forest sobre fundo claro · light: Linen sobre fundo escuro ou foto */
  tone?: "solid" | "light";
  /** Texto do botão. Padrão: "Reservar". */
  label?: string;
  /** Categoria já escolhida: vai para o formulário de pedido como ?suite=<slug>. */
  suite?: string;
  className?: string;
};

const tones = {
  solid: "bg-forest text-linen hover:bg-ink-soft",
  light: "bg-linen text-forest hover:bg-paper",
};

/** Botão Reservar: leva ao motor de reservas, se configurado, ou ao formulário de pedido. */
export async function BookButton({ tone = "solid", label, suite, className = "" }: BookButtonProps) {
  const t = await getTranslations();
  const target = bookingTarget(hotelConfig);
  const classes = `inline-flex min-h-11 items-center justify-center px-6 text-xs font-semibold uppercase tracking-label transition-colors duration-300 ${tones[tone]} ${className}`;
  const text = label ?? t("Nav.book");

  if (target.kind === "external") {
    // Cada motor de reservas tem o próprio formato de link; a categoria não é repassada.
    return (
      <a href={target.href} target="_blank" rel="noopener" className={classes}>
        {text}
        <span className="sr-only"> {t("A11y.opensInNewTab")}</span>
      </a>
    );
  }

  return (
    <Link href={suite ? { pathname: target.href, query: { suite } } : target.href} className={classes}>
      {text}
    </Link>
  );
}
