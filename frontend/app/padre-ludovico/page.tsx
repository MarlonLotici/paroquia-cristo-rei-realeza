import type { Metadata } from "next";
import Image from "next/image";
import { getPadreLudovico, mediaUrl } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Araucaria, IconeBencao, IconePilar } from "@/components/decor";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Padre Ludovico Redin",
  description:
    "Biografia e homenagem ao Padre Ludovico Redin, primeiro pároco de Realeza — PR e patrono do Centro Juvenil que leva seu nome.",
};

export default async function PadrePage() {
  const padre = await getPadreLudovico();
  const fotoStrapi = mediaUrl(padre?.foto?.url);
  const foto = fotoStrapi ?? "/media/cristo-rei.webp";

  return (
    <>
      <PageHero
        titulo={padre?.nome ?? "Padre Ludovico Redin"}
        subtitulo={padre?.subtitulo ?? "De Pioneiro a Guardião da Nossa Fé"}
      />

      {/* Introdução */}
      <section className="container-site py-14 md:py-20">
        <div className="grid md:grid-cols-3 gap-10 md:gap-14 max-w-5xl mx-auto">
          <div className="md:col-span-1">
            <div className="relative sticky top-24">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg ring-4 ring-white">
                <Image
                  src={foto}
                  alt={padre?.nome ?? "Padre Ludovico"}
                  fill
                  priority
                  unoptimized={!!fotoStrapi}
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-cover"
                />
              </div>
              {padre?.tituloDestaque && (
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-vermelho text-white text-sm font-semibold px-5 py-2 shadow-lg">
                  {padre.tituloDestaque}
                </span>
              )}
            </div>
          </div>
          <Reveal className="md:col-span-2 mt-6 md:mt-0">
            {padre?.resumo && (
              <p className="text-xl md:text-2xl font-titulo text-verde-escuro leading-snug">
                {padre.resumo}
              </p>
            )}
          </Reveal>
        </div>
      </section>

      {/* Indicador de que a página continua abaixo */}
      {padre?.desbravadorTexto && (
        <div className="container-site pb-10 md:pb-14 -mt-6 flex justify-center">
          <a
            href="#desbravador"
            aria-label="Continuar lendo"
            className="flex flex-col items-center gap-1 text-verde hover:text-verde-escuro transition-colors"
          >
            <span className="text-[10px] uppercase tracking-[0.18em]">Continue lendo</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="animate-bounce-down">
              <path d="M6 9l6 6l6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      )}

      {/* O Espírito Desbravador e Realizador */}
      {padre?.desbravadorTexto && (
        <section id="desbravador" className="bg-verde-suave">
          <div className="container-site py-16 md:py-20">
            <div className="max-w-3xl mx-auto">
              <Reveal>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-vermelho mb-2">
                  Antes de Realeza
                </span>
                <h2 className="text-2xl md:text-3xl font-semibold text-verde-escuro">
                  {padre.desbravadorTitulo}
                </h2>
                <RichText texto={padre.desbravadorTexto} className="mt-5" />
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* A Bênção contra os Temporais — bloco especial */}
      {padre?.bencaoTexto && (
        <section className="bg-verde-escuro text-white">
          <div className="container-site py-16 md:py-20">
            <div className="max-w-3xl mx-auto text-center">
              <Reveal>
                <span className="mx-auto w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white">
                  <IconeBencao className="w-7 h-7" />
                </span>
                <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                  Memória viva dos pioneiros
                </span>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                  {padre.bencaoTitulo}
                </h2>
                <RichText texto={padre.bencaoTexto} className="mt-5 text-white/85 text-left sm:text-center" />
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Legado: Centro Juvenil */}
      {padre?.legadoTexto && (
        <section className="container-site py-16 md:py-20">
          <div className="max-w-4xl mx-auto">
            <Reveal className="flex flex-col sm:flex-row items-start gap-6 md:gap-10">
              <span className="shrink-0 w-14 h-14 rounded-full bg-verde-suave text-verde flex items-center justify-center">
                <IconePilar tipo="catequese" className="w-7 h-7" />
              </span>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-vermelho">
                  O passado que segue vivo
                </span>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-verde-escuro">
                  {padre.legadoTitulo}
                </h2>
                <RichText texto={padre.legadoTexto} className="mt-5" />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Encerramento: Gratidão Eterna + citação */}
      {(padre?.encerramentoTexto || padre?.citacao) && (
        <section className="bg-creme">
          <div className="container-site py-16 md:py-20">
            <div className="max-w-3xl mx-auto text-center">
              {padre?.encerramentoTitulo && (
                <Reveal>
                  <h2 className="text-2xl md:text-3xl font-semibold text-verde-escuro">
                    {padre.encerramentoTitulo}
                  </h2>
                </Reveal>
              )}
              {padre?.encerramentoTexto && (
                <Reveal delay={60}>
                  <RichText texto={padre.encerramentoTexto} className="mt-5 text-left sm:text-center" />
                </Reveal>
              )}
              {padre?.citacao && (
                <Reveal delay={120}>
                  <div className="pergaminho-claro relative mt-10 px-6 py-8 md:px-10 md:py-10">
                    <span className="absolute top-3 left-5 font-titulo text-5xl text-vermelho/25 select-none leading-none">
                      &ldquo;
                    </span>
                    <p className="font-titulo text-lg md:text-xl text-verde-escuro italic leading-relaxed">
                      {padre.citacao}
                    </p>
                    <Araucaria className="w-6 h-7 text-verde/50 mx-auto mt-4" />
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
