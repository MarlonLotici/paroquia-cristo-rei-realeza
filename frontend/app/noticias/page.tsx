import type { Metadata } from "next";
import { getNoticias } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { NoticiaCard } from "@/components/NoticiaCard";
import { Reveal } from "@/components/Reveal";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "Notícias, avisos e novidades da Paróquia Cristo Rei em Realeza — PR.",
};

export default async function NoticiasPage() {
  const noticias = await getNoticias(100);

  return (
    <>
      <PageHero titulo="Notícias e Avisos" subtitulo="Acompanhe a vida da nossa comunidade" />
      <section className="container-site py-14 md:py-20">
        {!noticias || noticias.length === 0 ? (
          <p className="text-center text-tinta-suave">
            Ainda não há notícias publicadas.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {noticias.map((n, i) => (
              <Reveal key={n.id} delay={(i % 3) * 70}>
                <NoticiaCard noticia={n} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
