import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/marlo/AppData/Local/Temp/claude/c--dev-site-par-quia-Cristo-Rei/2ccc93cd-8d5e-4a76-83b4-dbf96052d413/scratchpad";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
const msgs = [];

const pDesktop = await b.newPage();
pDesktop.on("pageerror", e => msgs.push(`[desktop][pageerror] ${e.message}`));
pDesktop.on("console", m => { if (m.type()==="error") msgs.push(`[desktop][console] ${m.text()}`); });
await pDesktop.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await pDesktop.goto("https://paroquiacristorei.netlify.app/", { waitUntil: "networkidle0", timeout: 60000 });
await pDesktop.addStyleTag({ content: ".reveal-hidden{opacity:1 !important}" });
await pDesktop.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
  window.scrollTo(0, 0);
});
await new Promise(r => setTimeout(r, 1000));
await pDesktop.screenshot({ path: `${OUT}/live2-desktop.png`, fullPage: true });

const pMobile = await b.newPage();
await pMobile.setViewport({ width: 390, height: 800, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await pMobile.goto("https://paroquiacristorei.netlify.app/", { waitUntil: "networkidle0", timeout: 60000 });
await new Promise(r => setTimeout(r, 1500));
await pMobile.screenshot({ path: `${OUT}/live2-mobile-hero.png` });

await b.close();
console.log("MSGS:", msgs.length);
console.log(msgs.join("\n"));
