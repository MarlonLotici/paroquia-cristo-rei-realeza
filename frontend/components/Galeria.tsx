"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export type ItemGaleria = {
  id: number;
  tipo: "foto" | "video";
  src: string;
  thumb: string;
  legenda?: string;
  /** true quando src/thumb vêm do Strapi (ver ehMediaStrapi em lib/strapi.ts) */
  semOtimizacao?: boolean;
};

function PlayBadge() {
  return (
    <span className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/25 transition-colors">
      <span className="w-11 h-11 rounded-full bg-vermelho/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </span>
  );
}

/** Mosaico: 1 foto grande + até 4 pequenas ao lado. Usado em "Nossa História". */
export function GaleriaMosaico({ itens }: { itens: ItemGaleria[] }) {
  const [aberto, setAberto] = useState<number | null>(null);
  if (itens.length === 0) return null;
  const [grande, ...pequenas] = itens;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 h-[340px] sm:h-[400px]">
        <button
          onClick={() => setAberto(0)}
          className="relative row-span-2 rounded-2xl overflow-hidden group"
        >
          <Image
            src={grande.thumb}
            alt={grande.legenda ?? ""}
            fill
            unoptimized={grande.semOtimizacao}
            sizes="(max-width: 640px) 45vw, 320px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </button>
        <div className="grid grid-cols-2 gap-3">
          {pequenas.slice(0, 4).map((item, i) => (
            <button
              key={item.id}
              onClick={() => setAberto(i + 1)}
              className="relative rounded-xl overflow-hidden group aspect-square"
            >
              <Image
                src={item.thumb}
                alt={item.legenda ?? ""}
                fill
                unoptimized={item.semOtimizacao}
                sizes="160px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>
      <Lightbox itens={itens} indiceAberto={aberto} onClose={() => setAberto(null)} onNavegar={setAberto} />
    </>
  );
}

/** Grade uniforme de fotos/vídeos, usada na "Galeria da Comunidade". */
export function GaleriaGrade({ itens }: { itens: ItemGaleria[] }) {
  const [aberto, setAberto] = useState<number | null>(null);
  if (itens.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {itens.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setAberto(i)}
            className="relative aspect-square rounded-xl overflow-hidden group"
          >
            <Image
              src={item.thumb}
              alt={item.legenda ?? ""}
              fill
              unoptimized={item.semOtimizacao}
              sizes="(max-width: 640px) 45vw, 220px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {item.tipo === "video" && <PlayBadge />}
          </button>
        ))}
      </div>
      <Lightbox itens={itens} indiceAberto={aberto} onClose={() => setAberto(null)} onNavegar={setAberto} />
    </>
  );
}

function Lightbox({
  itens,
  indiceAberto,
  onClose,
  onNavegar,
}: {
  itens: ItemGaleria[];
  indiceAberto: number | null;
  onClose: () => void;
  onNavegar: (i: number) => void;
}) {
  useEffect(() => {
    if (indiceAberto === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavegar((indiceAberto + 1) % itens.length);
      if (e.key === "ArrowLeft") onNavegar((indiceAberto - 1 + itens.length) % itens.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [indiceAberto, itens.length, onClose, onNavegar]);

  if (indiceAberto === null) return null;
  const item = itens[indiceAberto];

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Fechar"
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>

      {itens.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onNavegar((indiceAberto - 1 + itens.length) % itens.length); }}
            aria-label="Anterior"
            className="absolute left-2 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNavegar((indiceAberto + 1) % itens.length); }}
            aria-label="Próximo"
            className="absolute right-2 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </>
      )}

      <div className="max-w-4xl w-full max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
        {item.tipo === "video" ? (
          <video
            key={item.src}
            src={item.src}
            poster={item.thumb}
            controls
            autoPlay
            className="w-full max-h-[85vh] mx-auto rounded-lg"
          />
        ) : (
          <div className="relative w-full h-[85vh]">
            <Image
              src={item.src}
              alt={item.legenda ?? ""}
              fill
              unoptimized={item.semOtimizacao}
              sizes="90vw"
              className="object-contain"
            />
          </div>
        )}
        {item.legenda && (
          <p className="mt-3 text-center text-white/80 text-sm">{item.legenda}</p>
        )}
      </div>
    </div>
  );
}
