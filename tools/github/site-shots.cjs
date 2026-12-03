// Screenshots GitHub Pages sites at phone size (540×960 CSS px, @2x = 1080×1920 JPEG), the
// framing used for hyperframes/github-2026/assets. Waits for network idle plus 3 s so
// animations settle.
//
//   node tools/github/site-shots.cjs <outdir> <base-url> <repo> [<repo> ...]
//   node tools/github/site-shots.cjs assets https://rajasekharponakala.github.io history scicook
const { chromium } = require("playwright");
const [OUT, BASE, ...sites] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const s of sites) {
    const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
    try {
      await p.goto(`${BASE}/${s}/`, { waitUntil: "networkidle", timeout: 45000 });
    } catch (e) {
      console.log("slow", s);
    }
    await p.waitForTimeout(3000);
    await p.screenshot({ path: `${OUT}/${s}.jpg`, type: "jpeg", quality: 82 });
    console.log("ok", s);
    await p.close();
  }
  await b.close();
})();
