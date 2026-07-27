import puppeteer from "puppeteer-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox"] });
const p = await b.newPage();
const msgs = [];
p.on("console", m => { if (["error","warning"].includes(m.type())) msgs.push(`[${m.type()}] ${m.text()}`); });
p.on("pageerror", e => msgs.push(`[pageerror] ${e.message}`));
await p.goto("http://localhost:3000/", { waitUntil: "networkidle0", timeout: 60000 });
await new Promise(r=>setTimeout(r,1500));
// mede visibilidade das seções novas
const vis = await p.evaluate(() => {
  const out = {};
  for (const t of ["Orações e Curiosidades","Missas Gravadas","Notícias e Avisos"]) {
    const el = [...document.querySelectorAll("h2")].find(h=>h.textContent.includes(t.split(" ")[0]));
    if (el) { const s=el.closest("section"); const r=s.getBoundingClientRect(); out[t]={h:Math.round(r.height), op:getComputedStyle(el).opacity}; }
    else out[t]="NAO ENCONTRADO";
  }
  return out;
});
console.log("VISIBILIDADE:", JSON.stringify(vis,null,1));
console.log("MENSAGENS (", msgs.length, "):");
console.log(msgs.slice(0,15).join("\n"));
await b.close();
