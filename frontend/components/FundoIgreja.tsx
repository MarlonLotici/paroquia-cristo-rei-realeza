import Image from "next/image";

/**
 * Fundo decorativo bem sutil (foto da igreja + véu branco pesado) para dar
 * textura a uma seção sem atrapalhar a leitura do conteúdo por cima.
 * Uso: envolva a seção com `className="relative overflow-hidden"` e
 * coloque este componente como primeiro filho, com o conteúdo em `relative z-10`.
 */
export function FundoIgreja() {
  return (
    <>
      <Image
        src="/media/igreja-fundo.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-[0.07]"
      />
      <div className="absolute inset-0 bg-white/70" />
    </>
  );
}
