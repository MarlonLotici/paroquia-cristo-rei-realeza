// Otimização de mídia do site — imagens (sharp) e vídeo do header (ffmpeg).
// Saída vai para frontend/public/media.
import sharp from "sharp";
import ffmpegPath from "ffmpeg-static";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";

const run = promisify(execFile);
const ROOT = path.resolve(process.cwd(), "..");
const SRC = path.join(ROOT, "assets-originais");
const OUT = path.join(ROOT, "frontend", "public", "media");

const kb = (b) => `${(b / 1024).toFixed(0)}KB`;
async function size(p) { try { return kb((await stat(p)).size); } catch { return "?"; } }

// [arquivo origem, nome saída, largura alvo, qualidade]
const IMAGES = [
  ["imagem jesus.jpg", "cristo-rei", 1000, 80],
  ["imagem matriz.jpg", "matriz", 1400, 78],
  ["matriz dia.jpeg", "matriz-dia", 1400, 78],
  ["99b8c1b3ae69840cd59c1a196a0546b9.jpg", "matriz-noite", 1600, 78],
  ["imagem povo dentro.webp", "assembleia", 1200, 78],
];

async function optimizeImages() {
  for (const [src, name, width, quality] of IMAGES) {
    const input = path.join(SRC, src);
    const out = path.join(OUT, `${name}.webp`);
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(out);
    console.log(`  img ${name}.webp  -> ${await size(out)}  (orig ${await size(input)})`);
  }
}

async function optimizeVideo() {
  const input = path.join(SRC, "quero_usar_essa_imagem_de_fund.mp4");
  const mp4 = path.join(OUT, "header.mp4");
  const webm = path.join(OUT, "header.webm");
  const poster = path.join(OUT, "header-poster.webp");

  // MP4 H.264: sem áudio, ~1280 largura, CRF 28, faststart p/ streaming
  await run(ffmpegPath, [
    "-y", "-i", input, "-an",
    "-vf", "scale='min(1280,iw)':-2",
    "-c:v", "libx264", "-profile:v", "high", "-crf", "28", "-preset", "slow",
    "-movflags", "+faststart", mp4,
  ]);
  console.log(`  vid header.mp4  -> ${await size(mp4)}`);

  // WebM VP9: alternativa mais leve
  await run(ffmpegPath, [
    "-y", "-i", input, "-an",
    "-vf", "scale='min(1280,iw)':-2",
    "-c:v", "libvpx-vp9", "-crf", "34", "-b:v", "0", "-deadline", "good", "-cpu-used", "2", webm,
  ]);
  console.log(`  vid header.webm -> ${await size(webm)}`);

  // Poster: primeiro frame como webp (fallback mobile/4G)
  const frame = path.join(OUT, "_frame.png");
  await run(ffmpegPath, ["-y", "-i", input, "-vframes", "1", "-vf", "scale='min(1280,iw)':-2", frame]);
  await sharp(frame).webp({ quality: 72 }).toFile(poster);
  console.log(`  img header-poster.webp -> ${await size(poster)}`);
}

async function main() {
  await mkdir(OUT, { recursive: true });
  console.log("Otimizando imagens...");
  await optimizeImages();
  console.log("Otimizando vídeo do header...");
  await optimizeVideo();
  console.log("Concluído. Saída em frontend/public/media/");
}

main().catch((e) => { console.error(e); process.exit(1); });
