/**
 * Cliente da API do Strapi (backend/CMS).
 * Todas as leituras usam ISR (revalidate) para refletir edições da secretaria
 * sem reconstruir o site, mantendo boa performance.
 */

const STRAPI_URL = process.env.STRAPI_URL ?? "http://localhost:1337";
const REVALIDATE_SECONDS = 60;

export function mediaUrl(url?: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL}${url}`;
}

/**
 * Em desenvolvimento o Strapi roda em localhost, e o otimizador de imagens
 * do Next.js recusa buscar de IPs privados/loopback (proteção contra SSRF) —
 * mesmo com remotePatterns configurado. Por isso, imagens vindas do Strapi
 * usam <Image unoptimized>. Em produção (domínio real do Strapi) isso deixa
 * de ser necessário, mas manter é inofensivo (Strapi já serve arquivos
 * pré-otimizados/redimensionados).
 */
export function ehMediaStrapi(url?: string | null): boolean {
  return !!url && url.startsWith(STRAPI_URL);
}

type StrapiMedia = {
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
  mime?: string;
};

async function strapiGet<T>(
  path: string,
  params: Record<string, string | number | boolean> = {}
): Promise<T | null> {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) qs.set(k, String(v));
  const url = `${STRAPI_URL}/api/${path}${qs.toString() ? `?${qs}` : ""}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) {
      // 404 em single type sem conteúdo é esperado — retorna null silenciosamente.
      if (res.status !== 404) {
        console.error(`[strapi] ${res.status} em ${url}`);
      }
      return null;
    }
    const json = await res.json();
    return json.data as T;
  } catch (err) {
    // Backend indisponível: o site continua renderizando com fallbacks.
    console.error(`[strapi] falha de rede em ${url}:`, err);
    return null;
  }
}

/* ---------- Tipos de conteúdo ---------- */

export type Noticia = {
  id: number;
  documentId: string;
  titulo: string;
  slug: string;
  resumo?: string;
  conteudo?: string;
  data: string;
  destaque?: boolean;
  capa?: StrapiMedia | null;
};

export type Capela = {
  id: number;
  documentId: string;
  nome: string;
  slug: string;
  endereco?: string;
  bairro?: string;
  latitude?: number | null;
  longitude?: number | null;
  responsavel?: string;
  telefone?: string;
  ehMatriz?: boolean;
  ordem?: number;
  foto?: StrapiMedia | null;
  horarios?: HorarioMissa[];
};

export type HorarioMissa = {
  id: number;
  documentId: string;
  diaSemana: string;
  horario: string;
  tipo?: string;
  localTexto?: string;
  observacao?: string;
  ordem?: number;
  capela?: Capela | null;
};

export type Oracao = {
  id: number;
  documentId: string;
  titulo: string;
  texto: string;
  referencia?: string;
  ordem?: number;
};

export type Curiosidade = {
  id: number;
  documentId: string;
  titulo: string;
  texto: string;
  ordem?: number;
};

export type ConfigHome = {
  heroTitulo?: string;
  heroFrase?: string;
  heroCtaTexto?: string;
  heroCtaLink?: string;
  youtubeCanalId?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
  whatsapp?: string;
  telefone?: string;
  email?: string;
  endereco?: string;
};

export type Pilar = {
  id: number;
  titulo: string;
  texto: string;
  icone: "oracao" | "catequese" | "social";
};

export type Historia = {
  titulo?: string;
  resumo?: string;
  imagem?: StrapiMedia | null;
  introTitulo?: string;
  introTexto?: string;
  marcoAno?: string;
  marcoTitulo?: string;
  marcoTexto?: string;
  pilaresTitulo?: string;
  pilaresTexto?: string;
  pilares?: Pilar[];
  missaoTitulo?: string;
  missaoTexto?: string;
  citacao?: string;
};

export type PadreLudovico = {
  nome?: string;
  subtitulo?: string;
  tituloDestaque?: string;
  resumo?: string;
  foto?: StrapiMedia | null;
  desbravadorTitulo?: string;
  desbravadorTexto?: string;
  bencaoTitulo?: string;
  bencaoTexto?: string;
  legadoTitulo?: string;
  legadoTexto?: string;
  encerramentoTitulo?: string;
  encerramentoTexto?: string;
  citacao?: string;
};

export type Contato = {
  endereco?: string;
  telefone?: string;
  whatsapp?: string;
  email?: string;
  horarioSecretaria?: string;
  mapaEmbedUrl?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
};

export type Dizimo = {
  titulo?: string;
  texto?: string;
  pixChave?: string;
  pixTipo?: string;
  beneficiario?: string;
  banco?: string;
  agencia?: string;
  conta?: string;
  qrCode?: StrapiMedia | null;
};

export type FotoGaleria = {
  id: number;
  documentId: string;
  legenda?: string;
  destaque?: boolean;
  ordem?: number;
  arquivo?: StrapiMedia | null;
  capa?: StrapiMedia | null;
};

export type Carismaticos = {
  titulo?: string;
  resumo?: string;
  texto?: string;
  diaEncontro?: string;
  horario?: string;
  local?: string;
  contato?: string;
  foto?: StrapiMedia | null;
};

export type EncomendaMissa = {
  titulo?: string;
  texto?: string;
  whatsapp?: string;
};

/* ---------- Getters ---------- */

export function getConfig() {
  return strapiGet<ConfigHome>("config-home", { "populate": "*" });
}

export function getNoticias(limit = 100) {
  return strapiGet<Noticia[]>("noticias", {
    "populate": "capa",
    "sort": "data:desc",
    "pagination[limit]": limit,
  });
}

export function getNoticia(slug: string) {
  return strapiGet<Noticia[]>("noticias", {
    "populate": "capa",
    "filters[slug][$eq]": slug,
  }).then((arr) => (arr && arr.length ? arr[0] : null));
}

export function getHorarios() {
  return strapiGet<HorarioMissa[]>("horarios-missa", {
    "populate": "capela",
    "sort": "ordem:asc",
    "pagination[limit]": 200,
  });
}

export function getCapelas() {
  return strapiGet<Capela[]>("capelas", {
    "populate": "*",
    "sort": "ordem:asc",
  });
}

export function getHistoria() {
  return strapiGet<Historia>("historia", { "populate[imagem]": "true", "populate[pilares]": "true" });
}

export function getPadreLudovico() {
  return strapiGet<PadreLudovico>("padre-ludovico", { "populate": "foto" });
}

export function getContato() {
  return strapiGet<Contato>("contato");
}

export function getDizimo() {
  return strapiGet<Dizimo>("dizimo", { "populate": "qrCode" });
}

export function getOracoes(limit = 20) {
  return strapiGet<Oracao[]>("oracoes", {
    "sort": "ordem:asc",
    "pagination[limit]": limit,
  });
}

export function getCuriosidades(limit = 6) {
  return strapiGet<Curiosidade[]>("curiosidades", {
    "sort": "ordem:asc",
    "pagination[limit]": limit,
  });
}

export function getFotosGaleria(limit = 30) {
  return strapiGet<FotoGaleria[]>("foto-galerias", {
    "populate[arquivo]": "true",
    "populate[capa]": "true",
    "sort": "ordem:asc",
    "pagination[limit]": limit,
  });
}

export function getCarismaticos() {
  return strapiGet<Carismaticos>("carismaticos", { "populate": "foto" });
}

export function getEncomendaMissa() {
  return strapiGet<EncomendaMissa>("encomenda-missa");
}

/** Junta endereço + bairro sem repetir o bairro se ele já aparecer no endereço. */
export function formatarEndereco(endereco?: string | null, bairro?: string | null): string {
  const e = (endereco ?? "").trim();
  const b = (bairro ?? "").trim();
  if (!e) return b;
  if (!b || e.toLowerCase().includes(b.toLowerCase())) return e;
  return `${e} — ${b}`;
}
