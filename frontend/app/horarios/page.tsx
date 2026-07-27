import type { Metadata } from "next";
import { getHorarios, getCapelas, formatarEndereco, type HorarioMissa } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Horários de Missa",
  description:
    "Horários de missas e celebrações da Paróquia Cristo Rei em Realeza — PR, na Igreja Matriz e nas capelas e comunidades.",
};

const ORDEM_DIAS = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

function ordenarDia(a: string, b: string) {
  return ORDEM_DIAS.indexOf(a) - ORDEM_DIAS.indexOf(b);
}

export default async function HorariosPage() {
  const [horarios, capelas] = await Promise.all([getHorarios(), getCapelas()]);

  // Agrupa horários por local (nome da capela ou texto livre).
  const porLocal = new Map<string, { horarios: HorarioMissa[]; endereco?: string }>();
  for (const h of horarios ?? []) {
    const nome = h.capela?.nome ?? h.localTexto ?? "Igreja Matriz";
    const endereco = formatarEndereco(h.capela?.endereco, h.capela?.bairro);
    const atual = porLocal.get(nome) ?? { horarios: [], endereco: endereco || undefined };
    atual.horarios.push(h);
    if (!atual.endereco && endereco) atual.endereco = endereco;
    porLocal.set(nome, atual);
  }

  const locais = [...porLocal.entries()];

  return (
    <>
      <PageHero
        titulo="Horários de Missa"
        subtitulo="Celebrações na Igreja Matriz e nas comunidades"
      />

      <section className="container-site py-14 md:py-20">
        {locais.length === 0 ? (
          <p className="text-center text-tinta-suave">
            Os horários serão publicados em breve.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {locais.map(([nome, info], i) => {
              const porDia = new Map<string, HorarioMissa[]>();
              for (const h of info.horarios) {
                const arr = porDia.get(h.diaSemana) ?? [];
                arr.push(h);
                porDia.set(h.diaSemana, arr);
              }
              const dias = [...porDia.keys()].sort(ordenarDia);
              return (
                <Reveal key={nome} delay={i * 60}>
                  <div className="rounded-2xl border border-linha bg-white p-6 md:p-8 h-full">
                    <h3 className="text-xl font-semibold text-verde-escuro flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-vermelho" />
                      {nome}
                    </h3>
                    {info.endereco && (
                      <p className="mt-1.5 ml-4 flex items-center gap-1.5 text-sm text-tinta-suave">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="shrink-0">
                          <path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z" stroke="currentColor" strokeWidth="2" />
                          <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
                        </svg>
                        {info.endereco}
                      </p>
                    )}
                    <ul className="mt-5 divide-y divide-linha">
                      {dias.map((dia) => (
                        <li key={dia} className="py-3 flex items-baseline justify-between gap-4">
                          <span className="font-medium text-tinta">{dia}</span>
                          <span className="text-right text-verde-escuro font-semibold tabular-nums">
                            {porDia
                              .get(dia)!
                              .sort((a, b) => (a.horario > b.horario ? 1 : -1))
                              .map((h) => (h.tipo ? `${h.horario} (${h.tipo})` : h.horario))
                              .join(" · ")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>

      {/* Encontre a missa mais perto — lista de capelas */}
      {capelas && capelas.length > 0 && (
        <section className="bg-creme">
          <div className="container-site py-14 md:py-20">
            <SectionHeading
              kicker="Encontre a missa mais perto de você"
              titulo="Capelas e Comunidades"
              centro
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {capelas.map((c, i) => (
                <Reveal key={c.id} delay={i * 50}>
                  <div className="rounded-2xl border border-linha bg-white p-6 h-full">
                    <div className="flex items-center gap-2">
                      {c.ehMatriz && (
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-white bg-vermelho px-2 py-0.5 rounded-full">
                          Matriz
                        </span>
                      )}
                      <h4 className="font-semibold text-verde-escuro">{c.nome}</h4>
                    </div>
                    {(c.endereco || c.bairro) && (
                      <p className="mt-2 text-sm text-tinta-suave">
                        {formatarEndereco(c.endereco, c.bairro)}
                      </p>
                    )}
                    {c.responsavel && (
                      <p className="mt-1 text-sm text-tinta-suave">
                        Responsável: {c.responsavel}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
