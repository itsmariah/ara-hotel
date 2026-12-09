type InfoLineProps = {
  /** Partes da linha; o que não for texto preenchido (vazio, false, 0, undefined) é pulado. */
  items: unknown[];
  className?: string;
};

/** Linha de informação ("2 horas · incluso · sujeito à maré e ao vento"), só com o que estiver preenchido. */
export function InfoLine({ items, className = "" }: InfoLineProps) {
  const parts = items.filter((item): item is string => typeof item === "string" && item !== "");
  if (parts.length === 0) return null;
  return <p className={`text-sm font-medium leading-relaxed ${className}`}>{parts.join(" · ")}</p>;
}
