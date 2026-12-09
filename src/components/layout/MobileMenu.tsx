"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { NavLink } from "./NavLink";

type MobileMenuProps = {
  openLabel: string;
  closeLabel: string;
  navLabel: string;
  links: { href: string; label: string }[];
  /** Conteúdo extra no pé do menu (botão Reservar, contato). Renderizado no servidor. */
  footer?: ReactNode;
};

/**
 * Menu de tela cheia para telas pequenas, com <dialog> nativo:
 * o navegador cuida do foco preso, da tecla Esc e de esconder o resto da página dos leitores de tela.
 */
export function MobileMenu({ openLabel, closeLabel, navLabel, links, footer }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  // Fecha ao trocar de página.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
        aria-label={openLabel}
        aria-haspopup="dialog"
      >
        <Icon name="menu" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={navLabel}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-forest p-0 text-linen backdrop:bg-forest/60 open:flex open:flex-col lg:hidden"
      >
        <div className="flex h-20 items-center justify-end px-6">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="-mr-2 inline-flex size-11 items-center justify-center"
            aria-label={closeLabel}
            autoFocus
          >
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label={navLabel} className="flex flex-1 flex-col justify-center px-8">
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  className="relative inline-block py-2 font-serif text-4xl after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:bg-sand after:transition-transform after:duration-500"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {footer ? <div className="px-8 pb-10">{footer}</div> : null}
      </dialog>
    </>
  );
}
