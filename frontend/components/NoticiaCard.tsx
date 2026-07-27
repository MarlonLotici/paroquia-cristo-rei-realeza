import Link from "next/link";
import Image from "next/image";
import type { Noticia } from "@/lib/strapi";
import { mediaUrl, ehMediaStrapi } from "@/lib/strapi";

function dataFormatada(iso: string) {
  try {
    return new Date(iso + "T00:00:00").toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function NoticiaCard({
  noticia,
  className = "",
}: {
  noticia: Noticia;
  className?: string;
}) {
  const capa = mediaUrl(noticia.capa?.url) ?? "/media/assembleia.webp";
  return (
    <Link
      href={`/noticias/${noticia.slug}`}
      className={`group block overflow-hidden rounded-2xl border border-linha bg-white transition-shadow hover:shadow-lg ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-creme-2">
        <Image
          src={capa}
          alt={noticia.capa?.alternativeText ?? noticia.titulo}
          fill
          unoptimized={ehMediaStrapi(capa)}
          sizes="(max-width: 768px) 90vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-vermelho">
          {dataFormatada(noticia.data)}
        </span>
        <h3 className="mt-1.5 text-lg font-semibold text-verde-escuro leading-snug line-clamp-2">
          {noticia.titulo}
        </h3>
        {noticia.resumo && (
          <p className="mt-2 text-sm text-tinta-suave leading-relaxed line-clamp-3">
            {noticia.resumo}
          </p>
        )}
        <span className="mt-3 inline-block text-sm font-semibold text-verde group-hover:text-verde-escuro">
          Ler mais →
        </span>
      </div>
    </Link>
  );
}
