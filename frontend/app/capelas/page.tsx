import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCapelas, mediaUrl, formatarEndereco, type HorarioMissa } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { DivisoriaAraucaria } from "@/components/decor";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Capelas e Comunidades",
  description:
    "Conheça todas as capelas e comunidades da Paróquia Cristo Rei em Realeza — PR e encontre a missa mais perto de você.",
};

const ORDEM_DIAS = [
  "Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira",
  "Quinta-feira", "Sexta-feira", "Sábado",
];

function resumoHorarios(horarios?: HorarioMissa[]) {
  if (!horarios || horarios.length === 0) return null;
  const porDia = new Map<string, string[]>();
  for (const h of horarios) {
    const arr = porDia.get(h.diaSemana) ?? [];
    arr.push(h.horario);
    porDia.set(h.diaSemana, arr);
  }
  return [...porDia.entries()]
    .sort((a, b) => ORDEM_DIAS.indexOf(a[0]) - ORDEM_DIAS.indexOf(b[0]))
    .map(([dia, hs]) => ({ dia: dia.replace("-feira", ""), horas: hs.sort().join(" · ") }));
}

export default async function CapelasPage() {
  const capelas = await getCapelas();

  return (
    <>
      <PageHero
        titulo="Capelas e Comunidades"
        subtitulo="Encontre a missa mais perto de você"
      />
      <section className="container-site py-14 md:py-20">
        <DivisoriaAraucaria className="mb-12" />

        {!capelas || capelas.length === 0 ? (
          <p className="text-center text-tinta-suave">
            As capelas e comunidades serão publicadas em breve.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capelas.map((c, idx) => {
              const foto = mediaUrl(c.foto?.url);
              const horarios = resumoHorarios(c.horarios);
              return (
                <Reveal key={c.id} delay={(idx % 3) * 70}>
                  <div className="rounded-2xl border border-linha bg-white overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow">
                    <div className="relative aspect-[16/10] bg-verde-suave">
                      {foto ? (
                        <Image src={foto} alt={c.nome} fill unoptimized sizes="(max-width:768px) 90vw, 380px" className="object-cover" />
                      ) : (
                        <Image src="/media/matriz-dia.webp" alt="" fill sizes="(max-width:768px) 90vw, 380px" className="object-cover opacity-90" />
                      )}
                      {c.ehMatriz && (
                        <span className="absolute top-3 left-3 text-[11px] font-semibold uppercase tracking-wide text-white bg-vermelho px-2.5 py-1 rounded-full">
                          Igreja Matriz
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-semibold text-lg text-verde-escuro">{c.nome}</h3>
                      {(c.endereco || c.bairro) && (
                        <p className="mt-1 text-sm text-tinta-suave">
                          {formatarEndereco(c.endereco, c.bairro)}
                        </p>
                      )}
                      {horarios && (
                        <ul className="mt-4 space-y-1.5 text-sm">
                          {horarios.map((h) => (
                            <li key={h.dia} className="flex justify-between gap-3">
                              <span className="text-tinta-suave">{h.dia}</span>
                              <span className="font-medium text-verde-escuro tabular-nums text-right">{h.horas}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {c.responsavel && (
                        <p className="mt-3 text-sm text-tinta-suave">Responsável: {c.responsavel}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}

        <div className="mt-14 text-center">
          <Link href="/horarios" className="text-sm font-semibold text-verde hover:text-verde-escuro">
            Ver todos os horários de missa →
          </Link>
        </div>
      </section>
    </>
  );
}
