import { Link } from "@/i18n/navigation";
import { Icon } from "./Icon";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/** Link de seção ("Conhecer o hotel →"): sublinhado fino que se completa no hover, seta que anda. */
export function TextLink({ href, children, tone = "dark", className = "" }: TextLinkProps) {
  const color = tone === "light" ? "text-linen after:bg-linen" : "text-forest after:bg-forest";

  return (
    <Link
      href={href}
      className={`group relative inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-label after:absolute after:bottom-2 after:left-0 after:h-px after:w-[calc(100%-2.25rem)] after:origin-left after:scale-x-40 after:transition-transform after:duration-500 after:ease-calm hover:after:scale-x-100 ${color} ${className}`}
    >
      {children}
      <Icon name="arrow-right" size={20} className="transition-transform duration-500 ease-calm group-hover:translate-x-1" />
    </Link>
  );
}
