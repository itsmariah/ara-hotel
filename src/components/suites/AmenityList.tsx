import { getTranslations } from "next-intl/server";
import { amenityIcons, type AmenityKey } from "@/config/suites";
import { Icon } from "@/components/ui/Icon";

/** Lista de comodidades com os ícones da marca, em duas colunas a partir do tablet. */
export async function AmenityList({ items }: { items: AmenityKey[] }) {
  const t = await getTranslations("Amenities");

  return (
    <ul className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
      {items.map((key) => (
        <li key={key} className="flex items-center gap-4 border-b border-forest/10 pb-5">
          <Icon name={amenityIcons[key]} className="shrink-0 text-foliage" />
          <span>{t(key)}</span>
        </li>
      ))}
    </ul>
  );
}
