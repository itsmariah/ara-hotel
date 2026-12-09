import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Tudo, menos /api, /_next, /_vercel e arquivos (caminhos com ponto).
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
