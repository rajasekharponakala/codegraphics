// Checks that a locally served composition loaded its vendored fonts (no silent fallback).
// Serve the build folder first, e.g. `python3 -m http.server 8765` inside build/<slug>/.
//
//   node tools/site-research/font-check.cjs [http://localhost:8765/] ["16px Inter" ...]
const { chromium } = require("playwright");
const [URL_ = "http://localhost:8765/", ...fonts] = process.argv.slice(2);
const FONTS = fonts.length ? fonts : ['16px "Space Grotesk"', "16px Inter", '16px "JetBrains Mono"'];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  p.on("requestfailed", (r) => console.log("fail", r.url(), r.failure()?.errorText));
  await p.goto(URL_, { waitUntil: "networkidle" });
  await p.waitForTimeout(1000);
  console.log(await p.evaluate((F) => F.map((f) => f + ": " + document.fonts.check(f)).join(" | "), FONTS));
  console.log("loaded:", await p.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family).join(", ")));
  await b.close();
})();
