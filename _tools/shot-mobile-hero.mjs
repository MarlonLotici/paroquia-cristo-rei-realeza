import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/marlo/AppData/Local/Temp/claude/c--dev-site-par-quia-Cristo-Rei/2ccc93cd-8d5e-4a76-83b4-dbf96052d413/scratchpad";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 800, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await p.goto("http://localhost:3000/", { waitUntil: "networkidle0", timeout: 60000 });
await new Promise(r => setTimeout(r, 1500)); // dar tempo do video renderizar um frame
await p.screenshot({ path: `${OUT}/mobile-hero.png` });
await b.close();
console.log("ok");
