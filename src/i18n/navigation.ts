import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Link e navegação que já respeitam o idioma atual. */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
