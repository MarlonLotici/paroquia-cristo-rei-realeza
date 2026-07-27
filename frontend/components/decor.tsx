/* Motivos decorativos inspirados na araucária (símbolo de Realeza). */

/** Silhueta de uma araucária (pinheiro-do-paraná). */
export function Araucaria({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 120" className={className} fill="none" aria-hidden="true">
      {/* tronco */}
      <path d="M49 118V40" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* galhos em candelabro, virando para cima nas pontas (típico da araucária) */}
      {[
        [50, 44, 16, 60],
        [50, 52, 22, 70],
        [50, 62, 28, 82],
        [50, 74, 33, 94],
      ].map(([x, y, dx, yy], i) => (
        <g key={i} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d={`M${x} ${y} L${x - dx} ${yy} M${x - dx} ${yy} l-3 -5`} />
          <path d={`M${x} ${y} L${x + dx} ${yy} M${x + dx} ${yy} l3 -5`} />
        </g>
      ))}
      {/* copa */}
      <path
        d="M50 14c6 6 8 14 4 22-3-4-5-5-4-9-3 5-6 6-8 3 0-7 3-12 8-16z"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  );
}

/** Divisória horizontal com uma pequena araucária ao centro. */
export function DivisoriaAraucaria({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-16 md:w-28 bg-gradient-to-r from-transparent to-pergaminho-borda" />
      <Araucaria className="w-6 h-7 text-verde shrink-0" />
      <span className="h-px w-16 md:w-28 bg-gradient-to-l from-transparent to-pergaminho-borda" />
    </div>
  );
}

/** Ícone de nuvem com cruz — usado no bloco da bênção contra os temporais. */
export function IconeBencao({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 16a4 4 0 01.4-7.98A5.5 5.5 0 0117.9 10.2 3.5 3.5 0 0117.5 17H7z" />
      <path d="M12 3v3M9 9l2-2M15 9l-2-2" />
    </svg>
  );
}

/** Ícones simples para os "pilares" de atuação da paróquia. */
export function IconePilar({
  tipo,
  className = "",
}: {
  tipo: "oracao" | "catequese" | "social";
  className?: string;
}) {
  const paths: Record<typeof tipo, React.ReactNode> = {
    oracao: (
      <path d="M12 3v3M8 8c0-2 1.8-4 4-4s4 2 4 4c0 3-2 4-2 7H10c0-3-2-4-2-7zM9 15h6M8 18h8M9 21h6" />
    ),
    catequese: (
      <path d="M4 6.5C6 5 9 5 12 6.5c3-1.5 6-1.5 8 0v11c-2-1.5-5-1.5-8 0-3-1.5-6-1.5-8 0v-11zM12 6.5V17.5" />
    ),
    social: (
      <path d="M8 12a3 3 0 100-6 3 3 0 000 6zM16 12a3 3 0 100-6 3 3 0 000 6zM3 20c0-3 2.5-5 5-5s5 2 5 5M13 20c0-2.5 2-4.5 4.5-4.5S22 17.5 22 20" />
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[tipo]}
    </svg>
  );
}
