import Image from "next/image";
import { Botao } from "./ui";

/**
 * Cabeçalho principal da home: vídeo animado (Cristo Rei) como fundo,
 * com overlay claro para legibilidade. No mobile mostramos apenas o
 * poster estático (economia de dados em 4G).
 */
export function Hero({
  titulo,
  frase,
  ctaTexto,
  ctaLink,
}: {
  titulo: string;
  frase: string;
  ctaTexto: string;
  ctaLink: string;
}) {
  return (
    <section className="relative w-full h-[72vh] min-h-[460px] max-h-[720px] overflow-hidden">
      {/* Vídeo (desktop/tablet) — enquadrado no topo p/ mostrar o rosto e os anjos */}
      <video
        className="hidden sm:block absolute inset-0 w-full h-full object-cover object-[50%_18%]"
        autoPlay
        muted
        loop
        playsInline
        poster="/media/header-poster.webp"
      >
        <source src="/media/header.mp4" type="video/mp4" />
      </video>

      {/* Poster estático (mobile) */}
      <Image
        src="/media/header-poster.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="sm:hidden object-cover object-[50%_15%]"
      />

      {/* Overlays: escurece levemente o topo p/ o header e gradiente claro embaixo */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-verde-escuro/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />

      {/* Conteúdo */}
      <div className="relative h-full container-site flex flex-col items-center justify-center text-center">
        <div className="w-full max-w-3xl mx-auto">
          <span className="block text-white/90 text-[10px] md:text-sm uppercase tracking-[0.15em] md:tracking-[0.22em] mb-4 drop-shadow">
            Paróquia Cristo Rei · Realeza — PR
          </span>
          <h1 className="text-white font-semibold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-balance drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]">
            {titulo}
          </h1>
          <p className="mt-5 text-white/95 text-base md:text-xl max-w-2xl mx-auto text-pretty drop-shadow">
            {frase}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Botao href={ctaLink} variante="claro">
              {ctaTexto}
            </Botao>
            <Botao href="/noticias" variante="contorno" className="!border-white/70 !text-white hover:!bg-white/10">
              Ver notícias
            </Botao>
          </div>
        </div>
      </div>

      {/* Indicador de que a página continua abaixo */}
      <a
        href="#depois-hero"
        aria-label="Rolar para ver mais"
        className="absolute bottom-14 md:bottom-16 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/85 hover:text-white transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.18em] drop-shadow">
          Role para ver mais
        </span>
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          className="animate-bounce-down drop-shadow"
        >
          <path d="M6 9l6 6l6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      {/* Onda decorativa na base */}
      <div className="absolute bottom-0 left-0 right-0 leading-[0]">
        <svg viewBox="0 0 1440 60" className="w-full h-[40px] md:h-[60px]" preserveAspectRatio="none">
          <path d="M0 60V30c240 30 480 30 720 10s480-40 720-10v30z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
