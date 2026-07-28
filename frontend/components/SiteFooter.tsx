import Link from "next/link";
import Image from "next/image";
import { getConfig, getContato } from "@/lib/strapi";
import { NAV } from "./nav-links";

export async function SiteFooter() {
  const [config, contato] = await Promise.all([getConfig(), getContato()]);

  const instagram = contato?.instagram || config?.instagram;
  const facebook = contato?.facebook || config?.facebook;
  const youtube = contato?.youtube || config?.youtube;
  const telefone = contato?.telefone || config?.telefone;
  const email = contato?.email || config?.email;
  const endereco = contato?.endereco || config?.endereco;

  const linksRapidos = [
    ...NAV.flatMap((i) =>
      i.children ? i.children : i.href ? [{ label: i.label, href: i.href }] : []
    ),
    { label: "Dízimo", href: "/dizimo" },
  ];

  return (
    <footer className="bg-verde-escuro text-white/85 mt-0">
      <div className="container-site py-14 grid gap-10 md:grid-cols-4">
        {/* Marca */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="/media/medalhao-paroquia.png"
              alt="Paróquia Cristo Rei"
              width={161}
              height={164}
              className="h-14 w-auto"
            />
            <div>
              <p className="font-titulo text-xl font-semibold text-white">
                Paróquia Cristo Rei
              </p>
              <p className="text-sm text-white/70">Realeza · Paraná</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
            Uma comunidade de fé, esperança e amor. Acompanhe nossas
            celebrações, notícias e eventos, e participe da vida da paróquia.
          </p>
          <div className="mt-5 flex gap-3">
            {instagram && <RedeIcone href={instagram} label="Instagram" d="M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM17.5 6.5h.01M4 8a4 4 0 014-4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8z" />}
            {facebook && <RedeIcone href={facebook} label="Facebook" d="M14 9h3V6h-3a3 3 0 00-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9z" />}
            {youtube && <RedeIcone href={youtube} label="YouTube" d="M3 8a3 3 0 013-3h12a3 3 0 013 3v8a3 3 0 01-3 3H6a3 3 0 01-3-3V8zm7 1.5v5l4.5-2.5L10 9.5z" />}
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Navegação</h3>
          <ul className="space-y-2 text-sm">
            {linksRapidos.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contato</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {endereco && <li>{endereco}</li>}
            {telefone && <li>{telefone}</li>}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="hover:text-white break-all">
                  {email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site py-5 text-xs text-white/60 flex flex-col sm:flex-row gap-2 justify-between">
          <span>
            © {new Date().getFullYear()} Paróquia Cristo Rei · Realeza — PR
          </span>
          <span>Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}

function RedeIcone({ href, label, d }: { href: string; label: string; d: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-full bg-white/10 hover:bg-vermelho hover:text-white flex items-center justify-center transition-colors"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d={d} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
