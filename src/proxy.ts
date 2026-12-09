import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { hotelConfig } from "./config/hotel";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

/** /suites/<slug> ou /<idioma>/suites/<slug> */
const suitePath = /^(?:\/[a-z]{2})?\/suites\/([^/]+)\/?$/;
const suiteSlugs = new Set(hotelConfig.suites.categories.map((suite) => suite.slug));

/** /reservar ou /<idioma>/reservar */
const bookingPath = /^(?:\/[a-z]{2})?\/reservar\/?$/;

/**
 * Idiomas (next-intl) e, antes disso, as suítes que não existem.
 * Com Cache Components, o layout começa a ser enviado antes de a página chamar notFound(),
 * e a resposta sairia com status 200. Aqui, a categoria desconhecida é desviada para um
 * caminho sem página, que o global-not-found responde com 404 de verdade.
 * Com motor de reservas configurado, /reservar leva direto a ele (mapa do site, 4.8).
 */
export default function proxy(request: NextRequest) {
  // Imagens de compartilhamento (/pt/.../opengraph-image): o Next aponta para o caminho com idioma,
  // e o next-intl o redirecionaria para o caminho sem prefixo. Passam direto, sem redirecionamento.
  if (request.nextUrl.pathname.endsWith("/opengraph-image")) return NextResponse.next();

  const engineUrl = hotelConfig.booking.engineUrl;
  if (engineUrl && bookingPath.test(request.nextUrl.pathname)) {
    return NextResponse.redirect(engineUrl);
  }

  const slug = request.nextUrl.pathname.match(suitePath)?.[1];
  if (slug && !suiteSlugs.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL(`/${routing.defaultLocale}/_nao-encontrado`, request.url));
  }
  return intl(request);
}

export const config = {
  // Tudo, menos /api, /_next, /_vercel e arquivos (caminhos com ponto).
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
