// First look at a site before writing a video about it: full-page screenshot, its visible
// text, and every control (links, buttons, inputs, tabs), plus page errors.
// Used on Telugudanam, Early Indians, Masala Lab Atlas and Plate & Power.
//
//   node tools/site-research/page-text.cjs <url> <outdir>
// Writes <outdir>/full.png, text.txt and ctrls.txt.
const { chromium } = require("playwright");
const fs = require("fs");
const [URL_, OUT] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 540, height: 700 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  p.on("requestfailed", (r) => errs.push("fail " + r.url()));
  await p.goto(URL_, { waitUntil: "networkidle", timeout: 90000 });
  await p.waitForTimeout(3000);
  fs.mkdirSync(OUT, { recursive: true });
  await p.screenshot({ path: `${OUT}/full.png`, fullPage: true });
  fs.writeFileSync(`${OUT}/text.txt`, await p.evaluate(() => document.body.innerText));
  const ctrls = await p.evaluate(() =>
    [...document.querySelectorAll("button,a[href],input,select,[role=tab]")].map(
      (e) => e.tagName + " " + (e.id ? "#" + e.id + " " : "") + (e.getAttribute("href") || "") + " " + (e.getAttribute("aria-label") || e.textContent.trim()).slice(0, 50),
    ),
  );
  fs.writeFileSync(`${OUT}/ctrls.txt`, ctrls.join("\n"));
  console.log(errs.slice(0, 6).join("\n") || "no errors", "height", await p.evaluate(() => document.body.scrollHeight));
  await b.close();
})();
