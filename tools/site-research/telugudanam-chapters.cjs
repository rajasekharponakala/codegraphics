// Telugudanam (ranjithraj.gitlab.io/telugudanam) research, Nov 2026.
// Clicks every chapter of the five modules and saves the chapter text to chapters.json: the source for hyperframes/explainer-telugu-findings.
//
//   node tools/site-research/telugudanam-chapters.cjs <outdir>
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const out = {};
  for (const h of ['script','language','literature','diaspora','digital']) {
    await p.goto('https://ranjithraj.gitlab.io/telugudanam/#/'+h, { waitUntil: 'networkidle', timeout: 90000 }); await p.waitForTimeout(2000);
    const names = await p.$$eval('button', bs => bs.map(b => b.getAttribute('aria-label') || b.textContent.trim()).filter(t => /^Chapter [IVXL]+ — /.test(t)));
    out[h] = [];
    for (const n of names) {
      await p.evaluate((n) => [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label') || b.textContent.trim()) === n).click(), n);
      await p.waitForTimeout(900);
      const t = await p.evaluate(() => { const m = document.querySelector('main') || document.body; return m.innerText; });
      const i = t.indexOf('CHAPTER '); const j = t.indexOf('REFERENCES');
      out[h].push({ n, text: t.slice(i, j > i ? j : i + 2500) });
    }
    console.log(h, names.length);
  }
  fs.writeFileSync(process.argv[2] + '/chapters.json', JSON.stringify(out, null, 1));
  await b.close();
})();
