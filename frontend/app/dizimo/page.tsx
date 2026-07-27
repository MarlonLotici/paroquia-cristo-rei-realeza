import type { Metadata } from "next";
import Image from "next/image";
import { getDizimo, mediaUrl } from "@/lib/strapi";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/ui";
import { CopiarPix } from "@/components/CopiarPix";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Dízimo e Ofertas",
  description:
    "Contribua com a Paróquia Cristo Rei de Realeza — PR por PIX ou depósito bancário.",
};

export default async function DizimoPage() {
  const dizimo = await getDizimo();
  const qr = mediaUrl(dizimo?.qrCode?.url);

  const dadosBanco = [
    dizimo?.banco && { rotulo: "Banco", valor: dizimo.banco },
    dizimo?.agencia && { rotulo: "Agência", valor: dizimo.agencia },
    dizimo?.conta && { rotulo: "Conta", valor: dizimo.conta },
    dizimo?.beneficiario && { rotulo: "Beneficiário", valor: dizimo.beneficiario },
  ].filter(Boolean) as { rotulo: string; valor: string }[];

  return (
    <>
      <PageHero
        titulo={dizimo?.titulo ?? "Dízimo e Ofertas"}
        subtitulo="Um gesto de amor e gratidão a Deus"
      />
      <section className="container-site py-14 md:py-20">
        <div className="max-w-4xl mx-auto">
          <RichText texto={dizimo?.texto} className="text-lg text-center max-w-2xl mx-auto" />

          <div className="mt-12 grid md:grid-cols-2 gap-6 items-stretch">
            {/* PIX */}
            <div className="rounded-3xl bg-verde-escuro text-white p-8 flex flex-col">
              <h2 className="text-2xl font-semibold">Contribuir por PIX</h2>
              {qr && (
                <div className="mt-6 self-center bg-white p-3 rounded-2xl">
                  <Image
                    src={qr}
                    alt="QR Code PIX"
                    width={200}
                    height={200}
                    unoptimized
                    className="w-44 h-44 object-contain"
                  />
                </div>
              )}
              {dizimo?.pixChave ? (
                <div className="mt-6">
                  <span className="text-xs uppercase tracking-wide text-pergaminho font-semibold">
                    Chave PIX {dizimo.pixTipo ? `(${dizimo.pixTipo})` : ""}
                  </span>
                  <CopiarPix chave={dizimo.pixChave} />
                  {dizimo.beneficiario && (
                    <p className="mt-3 text-sm text-white/75">
                      Beneficiário: {dizimo.beneficiario}
                    </p>
                  )}
                </div>
              ) : (
                <p className="mt-6 text-white/75 text-sm">
                  A chave PIX será disponibilizada em breve.
                </p>
              )}
            </div>

            {/* Depósito bancário */}
            <div className="rounded-3xl border border-linha bg-white p-8">
              <h2 className="text-2xl font-semibold text-verde-escuro">
                Depósito bancário
              </h2>
              {dadosBanco.length > 0 ? (
                <ul className="mt-6 space-y-4">
                  {dadosBanco.map((d) => (
                    <li key={d.rotulo} className="flex justify-between gap-4 border-b border-linha pb-3">
                      <span className="text-tinta-suave">{d.rotulo}</span>
                      <span className="font-semibold text-verde-escuro text-right">
                        {d.valor}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-tinta-suave text-sm">
                  Os dados bancários serão disponibilizados em breve. Você
                  também pode contribuir diretamente na secretaria paroquial.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
