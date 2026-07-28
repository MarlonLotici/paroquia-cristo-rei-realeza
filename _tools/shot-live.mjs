import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/marlo/AppData/Local/Temp/claude/c--dev-site-par-quia-Cristo-Rei/2ccc93cd-8d5e-4a76-83b4-dbf96052d413/scratchpad";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
const msgs = [];
const p = await b.newPage();
p.on("pageerror", e => msgs.push(`[pageerror] ${e.message}`));
p.on("console", m => { if (m.type()==="error") msgs.push(`[console] ${m.text()}`); });
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await p.goto("https://paroquiacristorei.netlify.app/", { waitUntil: "networkidle0", timeout: 60000 });
await p.addStyleTag({ content: ".reveal-hidden{opacity:1 !important}" });
await p.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 400) {
    window.scrollTo(0, y);
    await new Promise(r => setTimeout(r, 90));
  }
  window.scrollTo(0, 0);
});
await new Promise(r => setTimeout(r, 1000));
await p.screenshot({ path: `${OUT}/live-home.png`, fullPage: true });
await b.close();
console.log("MSGS:", msgs.length);
console.log(msgs.join("\n"));
