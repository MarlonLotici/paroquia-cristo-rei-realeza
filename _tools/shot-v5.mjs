import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/marlo/AppData/Local/Temp/claude/c--dev-site-par-quia-Cristo-Rei/2ccc93cd-8d5e-4a76-83b4-dbf96052d413/scratchpad";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
const msgs = [];
async function shot(name, url, width) {
  const p = await b.newPage();
  p.on("pageerror", e => msgs.push(`[${name}][pageerror] ${e.message}`));
  p.on("console", m => { if (m.type()==="error") msgs.push(`[${name}][console] ${m.text()}`); });
  await p.setViewport({ width, height: 900, deviceScaleFactor: 1.5, isMobile: width<700 });
  await p.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await p.addStyleTag({ content: ".reveal-hidden{opacity:1 !important}" });
  await new Promise(r=>setTimeout(r,700));
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  await p.close(); console.log("ok", name);
}
await shot("v5-home-desktop", "http://localhost:3000/", 1440);
await shot("v5-home-mobile", "http://localhost:3000/", 390);
await shot("v5-padre-desktop", "http://localhost:3000/padre-ludovico", 1440);
await shot("v5-carismaticos", "http://localhost:3000/carismaticos", 1440);
await shot("v5-encomendar", "http://localhost:3000/encomendar-missa", 1440);
await shot("v5-horarios", "http://localhost:3000/horarios", 1440);
await b.close();
console.log("MSGS:", msgs.length); console.log(msgs.join("\n"));
