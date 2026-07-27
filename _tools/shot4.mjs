import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/marlo/AppData/Local/Temp/claude/c--dev-site-par-quia-Cristo-Rei/2ccc93cd-8d5e-4a76-83b4-dbf96052d413/scratchpad";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await p.goto("http://localhost:3000/", { waitUntil: "networkidle0", timeout: 60000 });
await p.addStyleTag({ content: ".reveal-hidden{opacity:1 !important}" });
// rola até Missas Gravadas e espera imagens
await p.evaluate(() => { const el=[...document.querySelectorAll("h2")].find(h=>h.textContent.includes("Missas")); el?.scrollIntoView(); });
await new Promise(r=>setTimeout(r,2500));
const clip = await p.evaluate(() => { const el=[...document.querySelectorAll("h2")].find(h=>h.textContent.includes("Missas")).closest("section"); const r=el.getBoundingClientRect(); return {x:0,y:Math.max(0,r.top+window.scrollY),width:1440,height:r.height}; });
await p.screenshot({ path: `${OUT}/v4-missas.png`, clip: {...clip, y: 0}, captureBeyondViewport:false });
console.log("ok missas");
await b.close();
