import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/seo/site";

/** robots.txt: tudo liberado, com o endereço do sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
