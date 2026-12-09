import type { MetadataRoute } from "next";
import { hotelConfig } from "@/config/hotel";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { absoluteUrl, sitePaths } from "@/seo/site";

/** sitemap.xml: todas as páginas públicas, em cada idioma ligado. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePaths(hotelConfig).flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(getPathname({ href: path, locale })),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.startsWith("/suites") ? 0.8 : 0.6,
    })),
  );
}
