import type { Metadata } from "next";
import Image from "next/image";
import { getCarismaticos, mediaUrl } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Carismáticos",
  description:
    "Grupo de Renovação Carismática Católica da Paróquia Cristo Rei em Realeza — PR: dia, horário e local dos encontros.",
};

export default async function CarismaticosPage() {
  const grupo = await getCarismaticos();
  const foto = mediaUrl(grupo?.foto?.url);

  const info = [
    grupo?.diaEncontro && { rotulo: "Dia do encontro", valor: grupo.diaEncontro },
    grupo?.horario && { rotulo: "Horário", valor: grupo.horario },
    grupo?.local && { rotulo: "Local", valor: grupo.local },
    grupo?.contato && { rotulo: "Contato", valor: grupo.contato },
  ].filter(Boolean) as { rotulo: string; valor: string }[];

  return (
    <>
      <PageHero
        titulo={grupo?.titulo ?? "Renovação Carismática Católica"}
        subtitulo="Um grupo de oração, louvor e partilha"
      />
      <section className="container-site py-14 md:py-20">
        <div className="grid md:grid-cols-3 gap-10 md:gap-14 max-w-5xl mx-auto items-start">
          {foto && (
            <Reveal className="md:col-span-1">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
                <Image src={foto} alt={grupo?.titulo ?? "Carismáticos"} fill unoptimized sizes="(max-width:768px) 90vw, 320px" className="object-cover" />
              </div>
            </Reveal>
          )}
          <Reveal delay={80} className={foto ? "md:col-span-2" : "md:col-span-3"}>
            {grupo?.resumo && (
              <p className="text-xl md:text-2xl font-titulo text-verde-escuro leading-snug mb-6">
                {grupo.resumo}
              </p>
            )}
            <RichText texto={grupo?.texto} className="text-base md:text-lg" />

            {info.length > 0 && (
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {info.map((it) => (
                  <div key={it.rotulo} className="rounded-xl border border-linha bg-white px-4 py-3">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-vermelho">
                      {it.rotulo}
                    </span>
                    <span className="block mt-0.5 text-tinta font-medium">{it.valor}</span>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
