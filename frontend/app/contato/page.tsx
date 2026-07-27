import type { Metadata } from "next";
import { getContato, getConfig } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Paróquia Cristo Rei em Realeza — PR: endereço, telefone, e-mail e horários da secretaria.",
};

export default async function ContatoPage() {
  const [contato, config] = await Promise.all([getContato(), getConfig()]);

  const endereco = contato?.endereco || config?.endereco;
  const telefone = contato?.telefone || config?.telefone;
  const whatsapp = contato?.whatsapp || config?.whatsapp;
  const email = contato?.email || config?.email;

  const itens = [
    endereco && { rotulo: "Endereço", valor: endereco },
    telefone && { rotulo: "Telefone", valor: telefone },
    whatsapp && { rotulo: "WhatsApp", valor: whatsapp },
    email && { rotulo: "E-mail", valor: email, mailto: true },
    contato?.horarioSecretaria && {
      rotulo: "Secretaria Paroquial",
      valor: contato.horarioSecretaria,
    },
  ].filter(Boolean) as { rotulo: string; valor: string; mailto?: boolean }[];

  return (
    <>
      <PageHero titulo="Contato" subtitulo="Estamos à disposição para acolher você" />
      <section className="container-site py-14 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto items-start">
          <Reveal>
            <ul className="space-y-6">
              {itens.map((it) => (
                <li key={it.rotulo} className="border-l-2 border-vermelho pl-4">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-vermelho">
                    {it.rotulo}
                  </span>
                  {it.mailto ? (
                    <a
                      href={`mailto:${it.valor}`}
                      className="mt-1 block text-lg text-verde-escuro hover:underline break-all"
                    >
                      {it.valor}
                    </a>
                  ) : (
                    <span className="mt-1 block text-lg text-tinta whitespace-pre-line">
                      {it.valor}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            {contato?.mapaEmbedUrl ? (
              <div className="rounded-3xl overflow-hidden shadow-lg border border-linha aspect-[4/3]">
                <iframe
                  src={contato.mapaEmbedUrl}
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da paróquia"
                />
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-linha bg-creme p-10 text-center text-tinta-suave aspect-[4/3] flex items-center justify-center">
                O mapa de localização aparecerá aqui assim que for
                configurado no painel administrativo.
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
