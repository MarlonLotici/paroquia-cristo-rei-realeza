import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const titulo = Playfair_Display({
  variable: "--font-titulo",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const corpo = Inter({
  variable: "--font-corpo",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Paróquia Cristo Rei — Realeza/PR",
    template: "%s · Paróquia Cristo Rei",
  },
  description:
    "Site oficial da Paróquia Cristo Rei em Realeza — Paraná. Horários de missa, notícias, agenda, capelas e comunidades, dízimo e contato.",
  openGraph: {
    title: "Paróquia Cristo Rei — Realeza/PR",
    description:
      "Uma comunidade de fé, esperança e amor em Realeza. Horários de missa, notícias e agenda.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${titulo.variable} ${corpo.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-tinta">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
