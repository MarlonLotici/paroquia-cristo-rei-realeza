import Link from "next/link";

/** Título de seção com "olho" (kicker) dourado e traço decorativo. */
export function SectionHeading({
  kicker,
  titulo,
  centro = false,
  className = "",
}: {
  kicker?: string;
  titulo: string;
  centro?: boolean;
  className?: string;
}) {
  return (
    <div className={`${centro ? "text-center" : ""} ${className}`}>
      {kicker && (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-vermelho mb-2">
          {kicker}
        </span>
      )}
      <h2 className="text-2xl md:text-4xl font-semibold text-verde-escuro">
        {titulo}
      </h2>
      <span
        className={`mt-4 block h-0.5 w-16 rounded-full bg-verde ${centro ? "mx-auto" : ""}`}
      />
    </div>
  );
}

/** Botão / link estilizado. */
export function Botao({
  href,
  children,
  variante = "solido",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variante?: "solido" | "contorno" | "claro";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors";
  const estilos = {
    solido: "bg-verde text-white hover:bg-verde-escuro",
    contorno: "border border-verde text-verde-escuro hover:bg-verde-suave",
    claro: "bg-white/95 text-verde-escuro hover:bg-white",
  }[variante];
  return (
    <Link href={href} className={`${base} ${estilos} ${className}`}>
      {children}
    </Link>
  );
}

/** Renderiza texto simples (com parágrafos separados por linha em branco). */
export function RichText({
  texto,
  className = "",
}: {
  texto?: string | null;
  className?: string;
}) {
  if (!texto) return null;
  const paragrafos = texto.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <div className={`space-y-4 leading-relaxed text-tinta-suave ${className}`}>
      {paragrafos.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
