import type { Metadata } from "next";
import Image from "next/image";
import { getHistoria, mediaUrl } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Araucaria, DivisoriaAraucaria, IconePilar } from "@/components/decor";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Nossa História",
  description:
    "A história da Paróquia Cristo Rei em Realeza — PR: fé, comunidade e o carisma Cavanis.",
};

export default async function HistoriaPage() {
  const historia = await getHistoria();
  const imgStrapi = mediaUrl(historia?.imagem?.url);
  const img = imgStrapi ?? "/media/matriz.webp";

  return (
    <>
      <PageHero titulo={historia?.titulo ?? "Nossa História"} />

      {/* Introdução — pioneiros e fundação */}
      <section className="container-site py-14 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-lg mb-10">
            <Image
              src={img}
              alt={historia?.titulo ?? "Igreja Matriz Cristo Rei"}
              fill
              priority
              unoptimized={!!imgStrapi}
              sizes="(max-width: 768px) 92vw, 900px"
              className="object-cover"
            />
          </div>
          <Reveal>
            {historia?.resumo && (
              <p className="text-xl md:text-2xl font-titulo text-verde-escuro leading-snug mb-8">
                {historia.resumo}
              </p>
            )}
            {historia?.introTitulo && (
              <h2 className="text-2xl font-semibold text-verde-escuro mb-4">
                {historia.introTitulo}
              </h2>
            )}
            <RichText texto={historia?.introTexto} className="text-base md:text-lg" />
          </Reveal>
        </div>
      </section>

      {/* Marco: Carisma Cavanis — estilo linha do tempo */}
      {historia?.marcoTitulo && (
        <section className="bg-verde-escuro text-white">
          <div className="container-site py-16 md:py-20">
            <div className="max-w-4xl mx-auto">
              <Reveal className="flex items-start gap-6 md:gap-10">
                <div className="shrink-0 flex flex-col items-center">
                  <span className="font-titulo text-3xl md:text-5xl font-semibold text-white tabular-nums">
                    {historia.marcoAno}
                  </span>
                  <span className="mt-2 h-16 md:h-24 w-px bg-white/25" />
                  <Araucaria className="w-6 h-7 text-white/70" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    Um marco na nossa trajetória
                  </span>
                  <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                    {historia.marcoTitulo}
                  </h2>
                  <RichText texto={historia.marcoTexto} className="mt-5 text-white/85" />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Pilares — Matriz e Comunidades */}
      {historia?.pilares && historia.pilares.length > 0 && (
        <section className="container-site py-16 md:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-vermelho mb-2">
                Uma casa de casas
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold text-verde-escuro">
                {historia.pilaresTitulo}
              </h2>
              {historia.pilaresTexto && (
                <p className="mt-4 text-tinta-suave leading-relaxed">{historia.pilaresTexto}</p>
              )}
              <DivisoriaAraucaria className="mt-8 mb-10" />
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {historia.pilares.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <div className="h-full rounded-2xl border border-linha bg-white p-6 text-center hover:shadow-md hover:border-verde-claro transition-all">
                  <span className="mx-auto w-12 h-12 rounded-full bg-verde-suave text-verde flex items-center justify-center">
                    <IconePilar tipo={p.icone} className="w-6 h-6" />
                  </span>
                  <h3 className="mt-4 font-semibold text-verde-escuro">{p.titulo}</h3>
                  <p className="mt-2 text-sm text-tinta-suave leading-relaxed">{p.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Missão e citação de encerramento */}
      {(historia?.missaoTexto || historia?.citacao) && (
        <section className="bg-creme">
          <div className="container-site py-16 md:py-20">
            <div className="max-w-3xl mx-auto text-center">
              {historia?.missaoTitulo && (
                <Reveal>
                  <h2 className="text-2xl md:text-3xl font-semibold text-verde-escuro">
                    {historia.missaoTitulo}
                  </h2>
                </Reveal>
              )}
              {historia?.missaoTexto && (
                <Reveal delay={60}>
                  <RichText texto={historia.missaoTexto} className="mt-5 text-left sm:text-center" />
                </Reveal>
              )}
              {historia?.citacao && (
                <Reveal delay={120}>
                  <div className="pergaminho-claro relative mt-10 px-6 py-8 md:px-10 md:py-10">
                    <span className="absolute top-3 left-5 font-titulo text-5xl text-vermelho/25 select-none leading-none">
                      &ldquo;
                    </span>
                    <p className="font-titulo text-lg md:text-xl text-verde-escuro italic leading-relaxed">
                      {historia.citacao}
                    </p>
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
