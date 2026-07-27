import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2] || "http://localhost:3000/";
const width = Number(process.argv[3] || 390);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width, height: 800, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle0" });

const info = await page.evaluate((vw) => {
  const docW = document.documentElement.scrollWidth;
  const innerW = window.innerWidth;
  const culpados = [];
  document.querySelectorAll("*").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 || r.left < -1) {
      culpados.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || "").toString().slice(0, 70),
        left: Math.round(r.left),
        right: Math.round(r.right),
        w: Math.round(r.width),
      });
    }
  });
  // só os mais largos, sem filhos redundantes demais
  return { docW, innerW, vw, culpados: culpados.slice(0, 25) };
}, width);

console.log(JSON.stringify(info, null, 1));
await browser.close();
