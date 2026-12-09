import { BookButton } from "@/components/ui/BookButton";

/** No celular, o Reservar fica fixo no rodapé da tela (mapa do site, seção 2). */
export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-linen/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm lg:hidden">
      <BookButton className="w-full" />
    </div>
  );
}
