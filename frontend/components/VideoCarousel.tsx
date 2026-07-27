"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { VideoYoutube } from "@/lib/youtube";

export function VideoCarousel({ videos }: { videos: VideoYoutube[] }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState<VideoYoutube | null>(null);

  const rolar = (dir: number) => {
    const el = trilho.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={trilho}
        className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-1 px-1"
      >
        {videos.map((v) => (
          <button
            key={v.id}
            onClick={() => setAtivo(v)}
            className="group snap-start shrink-0 w-[80%] xs:w-[62%] sm:w-[44%] lg:w-[30%] text-left"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-verde-escuro shadow-sm">
              <Image
                src={v.thumb}
                alt={v.titulo}
                fill
                sizes="(max-width:768px) 80vw, 360px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-vermelho/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-verde-escuro line-clamp-2">
              {v.titulo}
            </p>
          </button>
        ))}
      </div>

      {videos.length > 1 && (
        <div className="hidden md:flex gap-2 justify-end mt-4">
          <button onClick={() => rolar(-1)} aria-label="Anterior" className="w-10 h-10 rounded-full border border-linha bg-white hover:bg-verde-suave flex items-center justify-center text-verde-escuro">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button onClick={() => rolar(1)} aria-label="Próximo" className="w-10 h-10 rounded-full border border-linha bg-white hover:bg-verde-suave flex items-center justify-center text-verde-escuro">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}

      {/* Modal do player */}
      {ativo && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setAtivo(null)}
        >
          <div className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${ativo.id}?autoplay=1&rel=0`}
                title={ativo.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="text-white text-sm line-clamp-1">{ativo.titulo}</p>
              <button
                onClick={() => setAtivo(null)}
                className="shrink-0 rounded-full bg-white/15 hover:bg-white/25 text-white px-4 py-1.5 text-sm"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
