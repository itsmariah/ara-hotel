/** Nomes dos ícones em public/icons/sprite.svg (gerado por brand-exploration/tools/build-icons.js). */
export type IconName =
  | "menu" | "close" | "arrow-left" | "arrow-right" | "chevron-down" | "plus" | "minus" | "check" | "play" | "pause"
  | "location" | "phone" | "mail" | "message" | "calendar" | "clock" | "key"
  | "bed" | "guests" | "area" | "sea-view" | "bathtub" | "air-conditioning" | "wifi"
  | "pool" | "breakfast" | "restaurant" | "bar" | "spa" | "parking" | "transfer" | "pet-friendly" | "accessibility"
  | "sunset" | "boat";

type IconProps = {
  name: IconName;
  /** 24 é o tamanho padrão; 20 é o mínimo para o traço não sumir. */
  size?: 20 | 24 | 32 | 40 | 48;
  className?: string;
};

/** Ícone decorativo: o texto ao lado (ou o aria-label do botão) é que dá o sentido. */
export function Icon({ name, size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} aria-hidden="true" focusable="false" className={className}>
      <use href={`/icons/sprite.svg#ara-icon-${name}`} />
    </svg>
  );
}
