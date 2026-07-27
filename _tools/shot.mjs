import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/marlo/AppData/Local/Temp/claude/c--dev-site-par-quia-Cristo-Rei/2ccc93cd-8d5e-4a76-83b4-dbf96052d413/scratchpad";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
async function shot(name, url, width, full=true) {
  const p = await b.newPage();
  await p.setViewport({ width, height: 900, deviceScaleFactor: 2, isMobile: width < 700, hasTouch: width < 700 });
  await p.goto(url, { waitUntil: "networkidle0" });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 800));
  await p.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 400));
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
  await p.close();
  console.log("ok", name);
}
await shot("m-home", "http://localhost:3000/", 390);
await shot("m-dizimo", "http://localhost:3000/dizimo", 390);
await shot("d-noticias", "http://localhost:3000/noticias", 1440);
await shot("d-padre", "http://localhost:3000/padre-ludovico", 1440);
await b.close();
