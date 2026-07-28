import { Araucaria } from "./decor";

const FRASES = [
  "Paróquia Cristo Rei",
  "Realeza — Paraná",
  "Uma comunidade de fé, esperança e amor",
  "Viva Cristo Rei!",
];

/** Faixa horizontal com rolagem contínua — só decorativa, dá sensação de movimento. */
export function Marquee() {
  // Duplicamos a lista de frases para o loop ficar contínuo/sem emenda.
  const itens = [...FRASES, ...FRASES];

  return (
    <div className="w-full overflow-hidden bg-verde-escuro py-3 select-none">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((rep) => (
          <div key={rep} className="flex items-center shrink-0" aria-hidden={rep === 1}>
            {itens.map((frase, i) => (
              <span key={i} className="flex items-center shrink-0">
                <span className="mx-6 text-sm md:text-base font-titulo font-medium text-white/90 whitespace-nowrap">
                  {frase}
                </span>
                <Araucaria className="w-4 h-5 text-dourado-claro shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
