import type { MetadataRoute } from "next";

/** Manifesto: nome, cores da marca e os ícones de public/brand/favicon (gerados por build-brand.js). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ARÁ · Exclusive Boutique Hotel",
    short_name: "ARÁ",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#EDE9DF",
    theme_color: "#192A25",
    icons: [
      { src: "/brand/favicon/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/favicon/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/favicon/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
