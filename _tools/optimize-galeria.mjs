// Otimiza as fotos e vídeos da pasta "fotos 2607" para a galeria da comunidade.
import sharp from "sharp";
import ffmpegPath from "ffmpeg-static";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";

const run = promisify(execFile);
const ROOT = path.resolve(process.cwd(), "..");
const SRC = path.join(ROOT, "fotos 2607");
const OUT = path.join(ROOT, "frontend", "public", "media", "galeria");

const kb = (b) => `${(b / 1024).toFixed(0)}KB`;
async function size(p) { try { return kb((await stat(p)).size); } catch { return "?"; } }

async function main() {
  await mkdir(OUT, { recursive: true });
  const files = (await readdir(SRC)).sort();

  let n = 0;
  const manifest = [];

  for (const f of files) {
    const input = path.join(SRC, f);

    if (/\.(jpe?g|png|webp)$/i.test(f)) {
      n++;
      const id = String(n).padStart(2, "0");
      const full = `galeria-${id}.webp`;
      const thumb = `galeria-${id}-thumb.webp`;
      await sharp(input).resize({ width: 1100, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(OUT, full));
      await sharp(input).resize({ width: 520, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(OUT, thumb));
      console.log(`img ${full} -> ${await size(path.join(OUT, full))}  (orig ${await size(input)})`);
      manifest.push({ type: "foto", full: `/media/galeria/${full}`, thumb: `/media/galeria/${thumb}` });
    }
  }

  let v = 0;
  for (const f of files) {
    if (/\.mp4$/i.test(f)) {
      v++;
      const input = path.join(SRC, f);
      const id = String(v).padStart(2, "0");
      const mp4 = `video-${id}.mp4`;
      const poster = `video-${id}-poster.webp`;
      const frame = path.join(OUT, `_frame${id}.png`);

      await run(ffmpegPath, [
        "-y", "-i", input, "-an",
        "-vf", "scale='min(720,iw)':-2",
        "-c:v", "libx264", "-profile:v", "high", "-crf", "27", "-preset", "slow",
        "-movflags", "+faststart", path.join(OUT, mp4),
      ]);
      await run(ffmpegPath, ["-y", "-i", input, "-vframes", "1", "-vf", "scale='min(720,iw)':-2", frame]);
      await sharp(frame).webp({ quality: 72 }).toFile(path.join(OUT, poster));

      console.log(`vid ${mp4} -> ${await size(path.join(OUT, mp4))}  (orig ${await size(input)})`);
      manifest.push({ type: "video", full: `/media/galeria/${mp4}`, thumb: `/media/galeria/${poster}` });
    }
  }

  // remove frames temporários
  const { rm } = await import("node:fs/promises");
  for (const f of await readdir(OUT)) {
    if (f.startsWith("_frame")) await rm(path.join(OUT, f));
  }

  console.log("\nManifest:");
  console.log(JSON.stringify(manifest, null, 1));
}

main().catch((e) => { console.error(e); process.exit(1); });
