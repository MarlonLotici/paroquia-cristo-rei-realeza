// Símbolo da paróquia — uma coroa, representando "Cristo Rei".
// Substituir pelo brasão oficial quando a paróquia fornecer o arquivo.

export function BrasaoCristoRei({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Coroa — Paróquia Cristo Rei"
      fill="none"
    >
      {/* Corpo da coroa (3 pontas) */}
      <path
        d="M8 34 L11 19 L18 27 L24 15 L30 27 L37 19 L40 34 Z"
        fill="currentColor"
      />
      {/* Faixa da base */}
      <rect x="7" y="33" width="34" height="7" rx="2" fill="currentColor" />
      {/* Pérolas nas pontas laterais */}
      <circle cx="11" cy="19" r="2.3" fill="currentColor" />
      <circle cx="37" cy="19" r="2.3" fill="currentColor" />
      {/* Joia central — sempre em vermelho */}
      <circle cx="24" cy="15" r="2.6" fill="var(--color-vermelho)" />
      {/* Pequenas joias na faixa */}
      <circle cx="14" cy="36.5" r="1.3" fill="var(--color-vermelho)" opacity="0.85" />
      <circle cx="24" cy="36.5" r="1.3" fill="var(--color-vermelho)" opacity="0.85" />
      <circle cx="34" cy="36.5" r="1.3" fill="var(--color-vermelho)" opacity="0.85" />
    </svg>
  );
}
