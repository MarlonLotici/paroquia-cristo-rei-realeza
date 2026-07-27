"use client";

import { useState } from "react";

/** Mostra a chave PIX com botão "copiar". */
export function CopiarPix({ chave }: { chave: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(chave);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* clipboard indisponível — ignora silenciosamente */
    }
  }

  return (
    <div className="mt-2 flex items-center gap-2 rounded-xl bg-white/10 p-2 pl-4">
      <span className="flex-1 font-mono text-sm break-all">{chave}</span>
      <button
        onClick={copiar}
        className="shrink-0 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-verde-escuro hover:bg-verde-suave transition-colors"
      >
        {copiado ? "Copiado!" : "Copiar"}
      </button>
    </div>
  );
}
