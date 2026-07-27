import type { Metadata } from "next";
import { getEncomendaMissa, getContato, getConfig } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PedidoMissaForm } from "./PedidoMissaForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Encomendar Missa",
  description:
    "Encomende uma missa por sua intenção na Paróquia Cristo Rei em Realeza — PR, pelo formulário ou pelo WhatsApp.",
};

function linkWhatsapp(numero: string) {
  const digitos = numero.replace(/\D/g, "");
  const texto = encodeURIComponent(
    "Olá! Gostaria de encomendar uma missa por uma intenção especial."
  );
  return `https://wa.me/${digitos}?text=${texto}`;
}

export default async function EncomendarMissaPage() {
  const [info, contato, config] = await Promise.all([
    getEncomendaMissa(),
    getContato(),
    getConfig(),
  ]);

  const whatsapp = info?.whatsapp || contato?.whatsapp || config?.whatsapp;

  return (
    <>
      <PageHero
        titulo={info?.titulo ?? "Encomendar uma Missa"}
        subtitulo="Uma intenção especial, celebrada em oração"
      />
      <section className="container-site py-14 md:py-20">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <RichText texto={info?.texto} className="text-lg text-center max-w-2xl mx-auto" />
          </Reveal>

          <div className="mt-12 grid md:grid-cols-5 gap-8 items-start">
            <Reveal delay={80} className="md:col-span-3 rounded-3xl border border-linha bg-white p-6 md:p-8">
              <h2 className="text-xl font-semibold text-verde-escuro mb-5">
                Preencha o formulário
              </h2>
              <PedidoMissaForm />
            </Reveal>

            <Reveal delay={140} className="md:col-span-2">
              <div className="rounded-3xl bg-verde-escuro text-white p-6 md:p-8 text-center">
                <h2 className="text-xl font-semibold">Prefere falar direto?</h2>
                <p className="mt-2 text-sm text-white/80">
                  Fale com a secretaria paroquial pelo WhatsApp.
                </p>
                {whatsapp ? (
                  <a
                    href={linkWhatsapp(whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white text-verde-escuro px-6 py-3 text-sm font-semibold hover:bg-white/90 transition-colors"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5.7 14.2c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.6-.6-2.9-1.3-4.8-4.2-5-4.4-.1-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.7 1.8.8 1.9.1.2.1.3 0 .5-.1.2-.1.3-.3.5l-.4.5c-.1.2-.3.3-.1.6.2.3.9 1.4 1.9 2.3 1.3 1.1 2.4 1.5 2.7 1.6.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.7.8 2 1 .3.1.5.2.5.3.1.2.1.6-.1 1.2z" />
                    </svg>
                    Chamar no WhatsApp
                  </a>
                ) : (
                  <p className="mt-5 text-sm text-white/70">
                    O WhatsApp da secretaria será disponibilizado em breve.
                  </p>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
