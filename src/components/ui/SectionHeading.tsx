type SectionHeadingProps = {
  id?: string;
  /** Rótulo pequeno acima do título (ex.: "O ARÁ"). */
  label?: string;
  title: string;
  text?: string;
  align?: "start" | "center";
  /** light: texto claro, para fundo Forest. */
  tone?: "dark" | "light";
  className?: string;
};

/** Rótulo + título (h2) + texto de abertura de uma seção. */
export function SectionHeading({ id, label, title, text, align = "start", tone = "dark", className = "" }: SectionHeadingProps) {
  const centered = align === "center";
  const muted = tone === "light" ? "text-sand" : "text-ink-soft";

  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {label ? <p className={`mb-5 text-xs font-semibold uppercase tracking-label ${muted}`}>{label}</p> : null}
      <h2 id={id} className="font-serif text-4xl leading-[1.1] text-balance sm:text-5xl">
        {title}
      </h2>
      {text ? <p className={`mt-6 text-lg leading-relaxed ${muted}`}>{text}</p> : null}
    </div>
  );
}
