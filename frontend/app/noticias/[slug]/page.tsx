import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNoticia, getNoticias, mediaUrl } from "@/lib/strapi";
import { RichText } from "@/components/ui";

export const revalidate = 60;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await getNoticia(slug);
  if (!noticia) return { title: "Notícia não encontrada" };
  return {
    title: noticia.titulo,
    description: noticia.resumo ?? undefined,
  };
}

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

export default async function NoticiaPage({ params }: Params) {
  const { slug } = await params;
  const noticia = await getNoticia(slug);
  if (!noticia) notFound();

  const capa = mediaUrl(noticia.capa?.url);

  return (
    <article className="pb-16 md:pb-24">
      {/* Capa */}
      <div className="relative w-full h-[240px] md:h-[420px] bg-verde-escuro">
        {capa ? (
          <Image
            src={capa}
            alt={noticia.capa?.alternativeText ?? noticia.titulo}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <Image
            src="/media/assembleia.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-90"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
      </div>

      <div className="container-site -mt-20 md:-mt-28 relative">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-linha p-7 md:p-12">
          <Link
            href="/noticias"
            className="text-sm font-semibold text-verde hover:text-verde-escuro"
          >
            ← Todas as notícias
          </Link>
          <span className="mt-4 block text-xs font-semibold uppercase tracking-wide text-vermelho">
            {dataFormatada(noticia.data)}
          </span>
          <h1 className="mt-2 text-3xl md:text-4xl font-semibold text-verde-escuro leading-tight">
            {noticia.titulo}
          </h1>
          {noticia.resumo && (
            <p className="mt-4 text-lg text-tinta-suave leading-relaxed">
              {noticia.resumo}
            </p>
          )}
          <hr className="my-7 border-linha" />
          <RichText texto={noticia.conteudo} className="text-base" />
        </div>
      </div>
    </article>
  );
}
