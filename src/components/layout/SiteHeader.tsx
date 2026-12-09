import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { mainNav } from "@/config/navigation";
import { Link } from "@/i18n/navigation";
import { BookButton } from "@/components/ui/BookButton";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

/** Cabeçalho: assinatura horizontal (mínimo de 160 px, regra da marca), menu e Reservar. */
export async function SiteHeader() {
  const t = await getTranslations();
  const links = mainNav.map((item) => ({ href: item.href, label: t(`Nav.${item.key}`) }));

  return (
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-linen/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        <Link href="/" className="shrink-0" aria-label={t("A11y.home")}>
          <Image
            src="/brand/logos/ara-horizontal-forest.svg"
            alt=""
            width={168}
            height={50}
            loading="eager"
            unoptimized
          />
        </Link>

        <nav aria-label={t("A11y.mainNav")} className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  className="relative py-2 text-sm font-medium after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-forest after:transition-transform after:duration-500 after:ease-calm hover:after:scale-x-100"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          {/* No celular, o Reservar fica na barra fixa do rodapé (MobileBookBar). */}
          <div className="hidden lg:block">
            <BookButton />
          </div>
          <MobileMenu
            openLabel={t("A11y.openMenu")}
            closeLabel={t("A11y.closeMenu")}
            navLabel={t("A11y.mainNav")}
            links={links}
            footer={<BookButton tone="light" className="w-full" />}
          />
        </div>
      </div>
    </header>
  );
}
