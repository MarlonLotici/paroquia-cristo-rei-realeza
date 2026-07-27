import Image from "next/image";

/**
 * Cabeçalho reduzido das páginas internas — "assinatura visual" com o
 * poster do vídeo ao fundo (leve) e o título da página.
 */
export function PageHero({
  titulo,
  subtitulo,
}: {
  titulo: string;
  subtitulo?: string;
}) {
  return (
    <section className="relative w-full h-[220px] md:h-[300px] overflow-hidden">
      <Image
        src="/media/header-poster.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-verde-escuro/55 to-verde-escuro/70" />
      <div className="relative h-full container-site flex flex-col items-center justify-center text-center">
        <div className="w-full max-w-3xl mx-auto">
          <h1 className="text-white font-semibold text-3xl md:text-5xl text-balance drop-shadow">
            {titulo}
          </h1>
          {subtitulo && (
            <p className="mt-3 text-white/90 max-w-2xl mx-auto text-pretty drop-shadow">
              {subtitulo}
            </p>
          )}
          <span className="mt-4 block h-0.5 w-16 rounded-full bg-vermelho mx-auto" />
        </div>
      </div>
    </section>
  );
}
