import Image from "next/image";
import Link from "next/link";
import {
  getConfig,
  getHorarios,
  getNoticias,
  getHistoria,
  getPadreLudovico,
  getOracoes,
  getCuriosidades,
  getFotosGaleria,
  mediaUrl,
  ehMediaStrapi,
  type FotoGaleria,
} from "@/lib/strapi";
import { getVideosYoutube } from "@/lib/youtube";
import { Hero } from "@/components/Hero";
import { FaixaHorarios } from "@/components/FaixaHorarios";
import { NewsCarousel } from "@/components/NewsCarousel";
import { VideoCarousel } from "@/components/VideoCarousel";
import { OracoesCuriosidades } from "@/components/OracoesCuriosidades";
import { GaleriaMosaico, GaleriaGrade, type ItemGaleria } from "@/components/Galeria";
import { Reveal } from "@/components/Reveal";
import { SectionHeading, Botao, RichText } from "@/components/ui";
import { DivisoriaAraucaria } from "@/components/decor";
import { Marquee } from "@/components/Marquee";
import { FundoIgreja } from "@/components/FundoIgreja";

export const revalidate = 60;

function paragrafos(texto?: string | null): string[] {
  if (!texto) return [];
  return texto.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
}

function paraItemGaleria(f: FotoGaleria): ItemGaleria | null {
  const ehVideo = (f.arquivo?.mime ?? "").startsWith("video");
  const src = mediaUrl(f.arquivo?.url);
  const thumb = mediaUrl(ehVideo ? f.capa?.url : f.arquivo?.url) ?? src;
  if (!src || !thumb) return null;
  return {
    id: f.id,
    tipo: ehVideo ? "video" : "foto",
    src,
    thumb,
    legenda: f.legenda,
    semOtimizacao: ehMediaStrapi(src),
  };
}

export default async function HomePage() {
  const [config, horarios, noticias, historia, padre, oracoes, curiosidades, fotosGaleria] =
    await Promise.all([
      getConfig(),
      getHorarios(),
      getNoticias(9),
      getHistoria(),
      getPadreLudovico(),
      getOracoes(),
      getCuriosidades(),
      getFotosGaleria(),
    ]);
  const videos = await getVideosYoutube(config?.youtubeCanalId);

  const padreImgStrapi = mediaUrl(padre?.foto?.url);
  const padreImg = padreImgStrapi ?? "/media/cristo-rei.webp";

  const itensGaleria = (fotosGaleria ?? [])
    .map(paraItemGaleria)
    .filter((i): i is ItemGaleria => i !== null);
  const fotosParaMosaico = itensGaleria.filter((i) => i.tipo === "foto").slice(0, 5);

  // Se ainda não há fotos cadastradas na galeria, cai para a foto única da história.
  const historiaImgStrapi = mediaUrl(historia?.imagem?.url);
  const historiaImgFallback = historiaImgStrapi ?? "/media/matriz-dia.webp";

  const idDepoisHero = "depois-hero";

  return (
    <>
      <Hero
        titulo={config?.heroTitulo ?? "Paróquia Cristo Rei"}
        frase={
          config?.heroFrase ??
          "Uma comunidade de fé, esperança e amor em Realeza — PR."
        }
        ctaTexto={config?.heroCtaTexto ?? "Ver horários de missa"}
        ctaLink={config?.heroCtaLink ?? "/horarios"}
      />

      {/* Faixa de horários — logo abaixo do cabeçalho */}
      {horarios && horarios.length > 0 ? (
        <FaixaHorarios horarios={horarios} id={idDepoisHero} />
      ) : (
        <span id={idDepoisHero} className="block h-0" />
      )}

      {/* História da Paróquia — mosaico de fotos da comunidade */}
      <section className="relative overflow-hidden">
        <FundoIgreja />
        <div className="container-site py-16 md:py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-start">
          <Reveal>
            {fotosParaMosaico.length >= 5 ? (
              <GaleriaMosaico itens={fotosParaMosaico} />
            ) : (
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src={historiaImgFallback}
                  alt="Igreja Matriz Cristo Rei"
                  fill
                  unoptimized={!!historiaImgStrapi}
                  sizes="(max-width: 768px) 90vw, 560px"
                  className="object-cover"
                />
              </div>
            )}
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading kicker="Nossa Paróquia" titulo={historia?.titulo ?? "Nossa História"} />
            {(() => {
              const [primeiro, segundo] = paragrafos(historia?.introTexto);
              return (
                <>
                  {primeiro && (
                    <p className="mt-6 text-lg font-titulo italic text-verde-escuro leading-snug">
                      {primeiro}
                    </p>
                  )}
                  {segundo && (
                    <p className="mt-4 text-tinta-suave leading-relaxed">{segundo}</p>
                  )}
                </>
              );
            })()}
            {historia?.marcoTitulo && (
              <p className="mt-4 text-tinta-suave leading-relaxed">
                Em <strong className="text-verde-escuro">{historia.marcoAno}</strong>, um novo
                capítulo começou com{" "}
                {historia.marcoTitulo.charAt(0).toLowerCase() + historia.marcoTitulo.slice(1)} —
                uma parceria que moldou a vida espiritual e educacional de toda a cidade.
              </p>
            )}
            <Botao href="/historia" variante="contorno" className="mt-8">
              Conhecer nossa história completa
            </Botao>
          </Reveal>
        </div>
        </div>
      </section>

      {/* Padre Ludovico + Orações/Curiosidades — lado a lado */}
      <section className="bg-verde-suave">
        <div className="container-site py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-8 items-stretch">
            {/* Padre Ludovico (compacto) */}
            <Reveal className="h-full flex flex-col justify-center">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-vermelho mb-2">
                Memória e Gratidão
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold text-verde-escuro">
                {padre?.nome ?? "Padre Ludovico Redin"}
              </h2>
              <div className="mt-5 flex flex-col sm:flex-row gap-6 items-center">
                <div className="sm:w-3/5">
                  {padre?.subtitulo && (
                    <p className="text-verde-escuro font-titulo text-lg italic">
                      {padre.subtitulo}
                    </p>
                  )}
                  <RichText texto={padre?.resumo} className="mt-3 text-sm" />
                  <Botao href="/padre-ludovico" variante="solido" className="mt-6">
                    Ler a homenagem completa
                  </Botao>
                </div>
                <div className="sm:w-2/5 shrink-0">
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg ring-4 ring-white">
                    <Image
                      src={padreImg}
                      alt={padre?.nome ?? "Padre Ludovico"}
                      fill
                      unoptimized={!!padreImgStrapi}
                      sizes="(max-width: 640px) 60vw, 220px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Orações e Curiosidades */}
            {oracoes && oracoes.length > 0 && (
              <Reveal delay={100}>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-vermelho mb-2">
                  Espiritualidade
                </span>
                <h2 className="text-2xl md:text-3xl font-semibold text-verde-escuro">
                  Orações e Curiosidades
                </h2>
                <DivisoriaAraucaria className="mt-4 mb-6 justify-start" />
                <OracoesCuriosidades
                  oracoes={oracoes}
                  curiosidades={curiosidades ?? []}
                />
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <Marquee />

      {/* Notícias recentes */}
      {noticias && noticias.length > 0 && (
        <section className="relative overflow-hidden bg-creme">
          <FundoIgreja />
          <div className="container-site py-16 md:py-24 relative z-10">
            <Reveal>
              <div className="flex items-end justify-between gap-4 mb-8">
                <SectionHeading kicker="Fique por dentro" titulo="Notícias e Avisos" />
                <Link
                  href="/noticias"
                  className="hidden sm:inline-block text-sm font-semibold text-verde hover:text-verde-escuro"
                >
                  Ver todas →
                </Link>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <NewsCarousel noticias={noticias} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Missas gravadas (YouTube) */}
      {videos && videos.length > 0 && (
        <section className="container-site py-16 md:py-24">
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-8">
              <SectionHeading kicker="Assista às celebrações" titulo="Missas Gravadas" />
              {config?.youtube && (
                <a
                  href={config.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-block text-sm font-semibold text-verde hover:text-verde-escuro"
                >
                  Ver o canal →
                </a>
              )}
            </div>
          </Reveal>
          <Reveal delay={80}>
            <VideoCarousel videos={videos} />
          </Reveal>
        </section>
      )}

      {/* Crédito e redes da Pascom Realeza (produz as lives/vídeos) */}
      <section className="bg-verde-suave">
        <div className="container-site py-16 md:py-20">
          <div className="grid sm:grid-cols-2 gap-10 md:gap-14 items-center max-w-4xl mx-auto">
            <Reveal className="text-center sm:text-left">
              <Image
                src="/media/logo-pascom.png"
                alt="Pascom Realeza — Pastoral da Comunicação"
                width={310}
                height={282}
                className="h-16 w-auto mx-auto sm:mx-0"
              />
              <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-verde-escuro">
                Acompanhe a Pascom Realeza
              </h2>
              <p className="mt-3 text-tinta-suave leading-relaxed">
                As lives das missas e os vídeos da nossa paróquia são produzidos
                com carinho pela Pascom Realeza (Pastoral da Comunicação). Siga
                as redes deles para não perder nenhuma celebração.
              </p>
            </Reveal>
            <Reveal delay={80} className="flex justify-center">
              <Image
                src="/media/pascom-contatos.webp"
                alt="Redes sociais da Pascom Realeza: Facebook, Instagram, YouTube, Threads, Kwai e TikTok — @pascomrealeza"
                width={700}
                height={1019}
                className="w-full max-w-[280px] rounded-2xl shadow-lg"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Galeria da Comunidade */}
      {itensGaleria.length > 0 && (
        <section className="bg-creme">
          <div className="container-site py-16 md:py-24">
            <Reveal>
              <SectionHeading kicker="Momentos" titulo="Galeria da Comunidade" centro />
              <DivisoriaAraucaria className="mt-6 mb-10" />
            </Reveal>
            <Reveal delay={80}>
              <GaleriaGrade itens={itensGaleria} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Banner: Dízimo + Encontre a missa */}
      <section className="container-site py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-6">
          <Reveal className="relative overflow-hidden rounded-3xl bg-verde-escuro text-white p-8 md:p-10">
            <h3 className="text-2xl md:text-3xl font-semibold">Dízimo e Ofertas</h3>
            <p className="mt-3 text-white/85 max-w-sm">
              Contribua com a missão da nossa paróquia de forma simples e segura,
              por PIX ou depósito.
            </p>
            <Botao href="/dizimo" variante="claro" className="mt-6">
              Como contribuir
            </Botao>
            <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-white/5" />
          </Reveal>
          <Reveal delay={100} className="relative overflow-hidden rounded-3xl bg-vermelho text-white p-8 md:p-10">
            <h3 className="text-2xl md:text-3xl font-semibold">
              Encontre uma missa perto de você
            </h3>
            <p className="mt-3 text-white/90 max-w-sm">
              Conheça as capelas e comunidades da paróquia e os horários de
              celebração em cada uma.
            </p>
            <Botao href="/capelas" variante="claro" className="mt-6 !text-vermelho">
              Ver capelas e horários
            </Botao>
            <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-white/10" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
