"use client";

import { useRef } from "react";
import type { Noticia } from "@/lib/strapi";
import { NoticiaCard } from "./NoticiaCard";

/** Carrossel horizontal de notícias com swipe (mobile) e setas (desktop). */
export function NewsCarousel({ noticias }: { noticias: Noticia[] }) {
  const trilho = useRef<HTMLDivElement>(null);

  const rolar = (dir: number) => {
    const el = trilho.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={trilho}
        className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-1 px-1"
      >
        {noticias.map((n) => (
          <NoticiaCard
            key={n.id}
            noticia={n}
            className="snap-start shrink-0 w-[85%] xs:w-[70%] sm:w-[46%] lg:w-[31%]"
          />
        ))}
      </div>

      {noticias.length > 1 && (
        <div className="hidden md:flex gap-2 justify-end mt-4">
          <button
            onClick={() => rolar(-1)}
            aria-label="Anterior"
            className="w-10 h-10 rounded-full border border-linha bg-white hover:bg-verde-suave flex items-center justify-center text-verde-escuro"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            onClick={() => rolar(1)}
            aria-label="Próximo"
            className="w-10 h-10 rounded-full border border-linha bg-white hover:bg-verde-suave flex items-center justify-center text-verde-escuro"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
