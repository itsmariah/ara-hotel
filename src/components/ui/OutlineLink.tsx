import { Link } from "@/i18n/navigation";

type OutlineLinkProps = {
  href: string;
  children: React.ReactNode;
  /** light: contorno claro, sobre foto ou Forest. */
  tone?: "dark" | "light";
};

/** Botão secundário (só contorno), ao lado do Reservar. */
export function OutlineLink({ href, children, tone = "dark" }: OutlineLinkProps) {
  const colors =
    tone === "light"
      ? "border-linen/70 text-linen hover:bg-linen hover:text-forest"
      : "border-forest/70 text-forest hover:bg-forest hover:text-linen";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center border px-6 text-xs font-semibold uppercase tracking-label transition-colors duration-300 ${colors}`}
    >
      {children}
    </Link>
  );
}
