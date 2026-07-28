import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <section className="container-site py-24 md:py-32 text-center">
      <Image
        src="/media/medalhao-paroquia.png"
        alt="Paróquia Cristo Rei"
        width={161}
        height={164}
        className="h-20 w-auto mx-auto"
      />
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-vermelho">
        Página não encontrada
      </p>
      <h1 className="mt-2 text-3xl md:text-5xl font-semibold text-verde-escuro">
        Ops! Não encontramos esta página.
      </h1>
      <p className="mt-4 text-tinta-suave max-w-md mx-auto">
        O endereço pode ter mudado ou a página não existe mais. Volte para o
        início e continue navegando.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-verde px-6 py-3 text-sm font-semibold text-white hover:bg-verde-escuro transition-colors"
      >
        Voltar ao início
      </Link>
    </section>
  );
}
