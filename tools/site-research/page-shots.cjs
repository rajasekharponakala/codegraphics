// Screenshots a list of paths on one site, viewport and full page, and logs page errors.
// First written for the festivals site (that video was dropped), kept as a general tool.
//
//   node tools/site-research/page-shots.cjs <base-url> <outdir> <name>=<path> [...]
//   node tools/site-research/page-shots.cjs https://example.org shots home=/ about=/about
const { chromium } = require("playwright");
const [BASE, OUT, ...pairs] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 540, height: 700 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  p.on("requestfailed", (r) => errs.push("fail " + r.url() + " " + r.failure()?.errorText));
  for (const pair of pairs) {
    const [n, u] = pair.split("=");
    await p.goto(BASE + u, { waitUntil: "networkidle", timeout: 60000 });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${OUT}/${n}.png` });
    await p.screenshot({ path: `${OUT}/${n}-full.png`, fullPage: true });
  }
  console.log(errs.slice(0, 8).join("\n") || "no errors");
  await b.close();
})();
