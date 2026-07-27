import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/marlo/AppData/Local/Temp/claude/c--dev-site-par-quia-Cristo-Rei/2ccc93cd-8d5e-4a76-83b4-dbf96052d413/scratchpad";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
async function shot(name, url, width) {
  const p = await b.newPage();
  await p.setViewport({ width, height: 900, deviceScaleFactor: 1.5, isMobile: width<700 });
  await p.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await p.addStyleTag({ content: ".reveal-hidden{opacity:1 !important} .reveal-in{animation:none !important}" });
  await new Promise(r=>setTimeout(r,500));
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  await p.close(); console.log("ok", name);
}
await shot("v3-home-desktop", "http://localhost:3000/", 1440);
await shot("v3-home-mobile", "http://localhost:3000/", 390);
await b.close();
