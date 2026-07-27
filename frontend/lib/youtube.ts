/**
 * Busca os vídeos recentes de um canal do YouTube pelo feed RSS público
 * (não requer chave de API). Usado no carrossel de missas gravadas.
 */

export type VideoYoutube = {
  id: string;
  titulo: string;
  publicado: string;
  thumb: string;
  url: string;
};

// Canal padrão da paróquia (Pascom Realeza) — usado se a config não informar.
const CANAL_PADRAO = "UCrWmZHY-bsKUsJD36NRks3A";
const REVALIDATE = 1800; // 30 min

function extrair(tag: string, bloco: string): string {
  const m = bloco.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].trim() : "";
}

export async function getVideosYoutube(
  canalId?: string,
  limite = 8
): Promise<VideoYoutube[]> {
  const canal = (canalId && canalId.trim()) || CANAL_PADRAO;
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${canal}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE },
      headers: { "User-Agent": "Mozilla/5.0 (compatible; ParoquiaCristoRei/1.0)" },
    });
    if (!res.ok) return [];
    const xml = await res.text();

    const entries = xml.split("<entry>").slice(1);
    const videos: VideoYoutube[] = [];
    for (const e of entries.slice(0, limite)) {
      const id = extrair("yt:videoId", e);
      if (!id) continue;
      videos.push({
        id,
        titulo: extrair("title", e),
        publicado: extrair("published", e),
        thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${id}`,
      });
    }
    return videos;
  } catch {
    return [];
  }
}
