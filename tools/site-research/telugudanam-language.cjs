// Telugudanam (ranjithraj.gitlab.io/telugudanam) research, Nov 2026.
// Checks the site's Telugu/English language switch (prints the first 300 characters after switching).
//
//   node tools/site-research/telugudanam-language.cjs <outdir>
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 540, height: 700 } });
  await p.goto('https://ranjithraj.gitlab.io/telugudanam/', { waitUntil: 'networkidle', timeout: 90000 }); await p.waitForTimeout(1500);
  await p.getByRole('button', { name: 'Switch language' }).click(); await p.waitForTimeout(1500);
  console.log((await p.evaluate(() => document.body.innerText)).slice(0, 300));
  await b.close();
})();
