"use client";

import type { ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";

/** Link do menu que se marca como página atual (aria-current) na própria seção e nas subpáginas. */
export function NavLink({ href, className = "", ...props }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? "after:scale-x-100" : "after:scale-x-0"}`}
      {...props}
    />
  );
}
