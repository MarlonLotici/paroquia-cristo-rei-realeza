"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "./nav-links";

export function SiteHeader() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);

  // Fecha o menu mobile ao trocar de página.
  useEffect(() => setAberto(false), [pathname]);

  // Sombra sutil ao rolar.
  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ativo = (href?: string) =>
    href && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur transition-shadow ${
        rolou ? "shadow-[0_2px_20px_rgba(0,0,0,0.06)]" : ""
      } border-b border-linha`}
    >
      <div className="container-site flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/media/medalhao-paroquia.png"
            alt="Paróquia Cristo Rei"
            width={161}
            height={164}
            priority
            className="h-11 md:h-14 w-auto"
          />
          <span className="leading-tight">
            <span className="block font-titulo text-lg md:text-xl text-verde-escuro font-semibold">
              Paróquia Cristo Rei
            </span>
            <span className="block text-[11px] md:text-xs tracking-wide text-tinta-suave uppercase">
              Realeza · Paraná
            </span>
          </span>
        </Link>

        {/* Navegação desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.label} className="relative group">
                <button className="px-3 py-2 text-sm font-medium text-tinta hover:text-verde transition-colors inline-flex items-center gap-1">
                  {item.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" className="opacity-60">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                </button>
                <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="min-w-52 rounded-xl border border-linha bg-white shadow-lg p-1.5">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block px-3 py-2 rounded-lg text-sm text-tinta hover:bg-verde-suave hover:text-verde-escuro transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className={`px-3 py-2 text-sm font-medium transition-colors relative ${
                  ativo(item.href) ? "text-verde-escuro" : "text-tinta hover:text-verde"
                }`}
              >
                {item.label}
                {ativo(item.href) && (
                  <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-vermelho" />
                )}
              </Link>
            )
          )}
          <Link
            href="/dizimo"
            className="ml-2 rounded-full bg-verde px-4 py-2 text-sm font-semibold text-white hover:bg-verde-escuro transition-colors"
          >
            Contribuir
          </Link>
        </nav>

        {/* Botão mobile */}
        <button
          className="md:hidden p-2 -mr-2 text-verde-escuro"
          onClick={() => setAberto((v) => !v)}
          aria-label="Abrir menu"
          aria-expanded={aberto}
        >
          {aberto ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          )}
        </button>
      </div>

      {/* Menu mobile */}
      {aberto && (
        <nav className="md:hidden border-t border-linha bg-white">
          <div className="container-site py-3 flex flex-col">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="py-1">
                  <span className="block px-2 py-2 text-xs font-semibold uppercase tracking-wide text-tinta-suave">
                    {item.label}
                  </span>
                  {item.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="block px-4 py-2.5 rounded-lg text-tinta hover:bg-verde-suave"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={`px-2 py-2.5 rounded-lg font-medium ${
                    ativo(item.href) ? "text-verde-escuro bg-verde-suave" : "text-tinta hover:bg-verde-suave"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
