import { getTranslations } from "next-intl/server";
import { BookButton } from "@/components/ui/BookButton";

/**
 * No celular, o Reservar fica fixo no rodapé da tela (mapa do site, seção 2).
 * <aside> com nome: quem navega por regiões com leitor de tela também encontra a barra.
 */
export async function MobileBookBar() {
  const t = await getTranslations("A11y");
  return (
    <aside
      aria-label={t("bookBar")}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-linen/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm lg:hidden"
    >
      <BookButton className="w-full" />
    </aside>
  );
}
