// Remove fundo preto sólido das logos (chroma-key) e otimiza as demais imagens novas.
import sharp from "sharp";
import path from "node:path";

const ROOT = path.resolve(process.cwd(), "..");
const OUT = path.join(ROOT, "frontend", "public", "media");

async function chaveiaPreto(nomeEntrada, nomeSaida, { limiar = 18, largura = 800 } = {}) {
  const entrada = path.join(ROOT, nomeEntrada);
  const img = sharp(entrada).resize({ width: largura, withoutEnlargement: true });
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (r <= limiar && g <= limiar && b <= limiar) {
      data[i + 3] = 0; // transparente
    }
  }

  const saida = path.join(OUT, nomeSaida);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim()
    .png({ quality: 90 })
    .toFile(saida);
  console.log("ok (chroma-key):", nomeSaida);
}

// Recorta só o medalhão (círculo) de dentro do logo, sem o texto de baixa
// resolução ao lado — o medalhão sozinho aguenta ser exibido bem maior.
async function extraiMedalhao(nomeEntrada, nomeSaida, regiao, { limiar = 18 } = {}) {
  const entrada = path.join(ROOT, nomeEntrada);
  const recortado = await sharp(entrada).extract(regiao).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data, info } = recortado;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (r <= limiar && g <= limiar && b <= limiar) data[i + 3] = 0;
  }

  const saida = path.join(OUT, nomeSaida);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim()
    .png({ quality: 90 })
    .toFile(saida);
  console.log("ok (medalhão):", nomeSaida);
}

async function otimizaFoto(nomeEntrada, nomeSaida, { largura = 1400, qualidade = 78 } = {}) {
  const entrada = path.join(ROOT, nomeEntrada);
  const saida = path.join(OUT, nomeSaida);
  await sharp(entrada)
    .resize({ width: largura, withoutEnlargement: true })
    .webp({ quality: qualidade })
    .toFile(saida);
  console.log("ok (foto):", nomeSaida);
}

await chaveiaPreto("assets-originais/paroquia.jpg", "logo-paroquia.png", { largura: 900 });
await extraiMedalhao("assets-originais/paroquia.jpg", "medalhao-paroquia.png", { left: 18, top: 76, width: 182, height: 212 });
await chaveiaPreto("assets-originais/pascom.jpg", "logo-pascom.png", { largura: 700 });
await otimizaFoto("assets-originais/igreja 1.jpg", "igreja-fundo.webp", { largura: 1600, qualidade: 75 });
await otimizaFoto("assets-originais/contatos.jpg", "pascom-contatos.webp", { largura: 700, qualidade: 82 });
