"use client";

import { useState } from "react";
import type { Oracao, Curiosidade } from "@/lib/strapi";

export function OracoesCuriosidades({
  oracoes,
  curiosidades,
}: {
  oracoes: Oracao[];
  curiosidades: Curiosidade[];
}) {
  const [i, setI] = useState(0);
  const total = oracoes.length;
  const atual = oracoes[i];
  const ir = (d: number) => setI((v) => (v + d + total) % total);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Esquerda: carrossel de orações (pergaminho) */}
      {atual && (
        <div className="pergaminho p-7 md:p-9 flex flex-col min-h-[340px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-vermelho">
              Oração
            </span>
            <span className="text-xs text-tinta-suave tabular-nums">
              {i + 1} / {total}
            </span>
          </div>

          <h3 className="mt-3 font-titulo text-2xl md:text-3xl font-semibold text-verde-escuro">
            {atual.titulo}
          </h3>

          <p className="mt-4 flex-1 text-tinta leading-relaxed whitespace-pre-line overflow-y-auto max-h-56 pr-1">
            {atual.texto}
          </p>

          <div className="mt-5 flex items-center justify-between">
            {atual.referencia ? (
              <span className="text-sm italic text-tinta-suave">— {atual.referencia}</span>
            ) : (
              <span />
            )}
            {total > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => ir(-1)}
                  aria-label="Oração anterior"
                  className="w-9 h-9 rounded-full bg-white/70 hover:bg-white border border-pergaminho-borda flex items-center justify-center text-verde-escuro"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button
                  onClick={() => ir(1)}
                  aria-label="Próxima oração"
                  className="w-9 h-9 rounded-full bg-white/70 hover:bg-white border border-pergaminho-borda flex items-center justify-center text-verde-escuro"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Direita: 6 caixinhas de curiosidades */}
      <div className="grid grid-cols-2 gap-4">
        {curiosidades.slice(0, 6).map((c) => (
          <div
            key={c.id}
            className="rounded-xl border border-linha bg-white p-4 hover:shadow-md hover:border-verde-claro transition-all flex flex-col"
          >
            <span className="w-7 h-7 rounded-full bg-verde-suave text-verde flex items-center justify-center mb-2 shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.5 5 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
            </span>
            <h4 className="text-sm font-semibold text-verde-escuro leading-snug">
              {c.titulo}
            </h4>
            <p className="mt-1 text-xs text-tinta-suave leading-relaxed line-clamp-4">
              {c.texto}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
