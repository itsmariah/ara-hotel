import { Icon } from "./Icon";

type FaqListProps = {
  items: { question: string; answer: string }[];
};

/**
 * Perguntas frequentes com <details>: abre e fecha sem JavaScript, pelo teclado,
 * e leitores de tela anunciam o estado (expandido/recolhido) sozinhos.
 */
export function FaqList({ items }: FaqListProps) {
  return (
    <div className="border-t border-forest/15">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-forest/15">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <Icon name="plus" size={20} className="shrink-0 group-open:hidden" />
            <Icon name="minus" size={20} className="hidden shrink-0 group-open:block" />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
