import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/marlo/AppData/Local/Temp/claude/c--dev-site-par-quia-Cristo-Rei/2ccc93cd-8d5e-4a76-83b4-dbf96052d413/scratchpad";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
async function shot(name, url, width, full=true) {
  const p = await b.newPage();
  await p.setViewport({ width, height: 900, deviceScaleFactor: 1.5, isMobile: width<700, hasTouch: width<700 });
  await p.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await p.evaluate(async () => { for (let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,60));} window.scrollTo(0,0); });
  await new Promise(r=>setTimeout(r,600));
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
  await p.close(); console.log("ok", name);
}
await shot("v2-home-desktop", "http://localhost:3000/", 1440);
await shot("v2-home-mobile", "http://localhost:3000/", 390);
await shot("v2-capelas", "http://localhost:3000/capelas", 1440);
await b.close();
