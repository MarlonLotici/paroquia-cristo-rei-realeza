"use client";

import { useMemo, useState } from "react";
import { formatarEndereco, type HorarioMissa } from "@/lib/strapi";

const ORDEM_DIAS = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

function diaDeHoje() {
  return ORDEM_DIAS[new Date().getDay()];
}

export function FaixaHorarios({ horarios, id }: { horarios: HorarioMissa[]; id?: string }) {
  const porDia = useMemo(() => {
    const mapa = new Map<string, HorarioMissa[]>();
    for (const h of horarios) {
      const arr = mapa.get(h.diaSemana) ?? [];
      arr.push(h);
      mapa.set(h.diaSemana, arr);
    }
    for (const arr of mapa.values()) {
      arr.sort((a, b) => (a.horario > b.horario ? 1 : -1));
    }
    return mapa;
  }, [horarios]);

  const dias = ORDEM_DIAS.filter((d) => porDia.has(d));
  const inicial = dias.includes(diaDeHoje()) ? diaDeHoje() : dias[0];
  const [ativo, setAtivo] = useState(inicial);

  if (dias.length === 0) return null;
  const doDia = porDia.get(ativo) ?? [];

  return (
    <section id={id} className="w-full bg-verde-escuro text-white">
      <div className="container-site py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-pergaminho">
              Celebrações
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mt-1">
              Horários de Missa
            </h2>
          </div>
          <a
            href="/horarios"
            className="text-sm text-white/85 hover:text-white underline underline-offset-4 self-start md:self-auto"
          >
            Ver todos os horários e capelas →
          </a>
        </div>

        {/* Abas por dia */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {dias.map((d) => (
            <button
              key={d}
              onClick={() => setAtivo(d)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                ativo === d
                  ? "bg-white text-verde-escuro"
                  : "bg-white/10 text-white/85 hover:bg-white/20"
              }`}
            >
              {d.replace("-feira", "")}
              {d === diaDeHoje() && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-vermelho ring-2 ring-verde-escuro"
                  aria-label="Hoje"
                  title="Hoje"
                />
              )}
            </button>
          ))}
        </div>

        {/* Lista de horários do dia */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {doDia.map((h) => {
            const endereco = formatarEndereco(h.capela?.endereco, h.capela?.bairro);
            return (
              <div
                key={h.id}
                className="rounded-xl bg-white/10 backdrop-blur px-4 py-3 flex items-center gap-4"
              >
                <span className="font-titulo text-2xl font-semibold text-pergaminho tabular-nums shrink-0">
                  {h.horario}
                </span>
                <span className="leading-tight min-w-0">
                  <span className="block font-medium">
                    {h.capela?.nome ?? h.localTexto ?? "Igreja Matriz"}
                  </span>
                  {(h.tipo || h.observacao) && (
                    <span className="block text-sm text-white/75">
                      {[h.tipo, h.observacao].filter(Boolean).join(" · ")}
                    </span>
                  )}
                  {endereco && (
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-white/60">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" className="shrink-0">
                        <path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z" stroke="currentColor" strokeWidth="2" />
                        <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      <span className="truncate">{endereco}</span>
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
