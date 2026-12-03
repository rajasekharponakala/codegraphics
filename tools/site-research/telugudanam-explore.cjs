// Telugudanam (ranjithraj.gitlab.io/telugudanam) research, Nov 2026.
// Screenshots each module's landing view and its Explore view (r0-4.png, e0-4.png).
//
//   node tools/site-research/telugudanam-explore.cjs <outdir>
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 540, height: 700 } });
  for (const [i, h] of ['script','language','literature','diaspora','digital'].entries()) {
    await p.goto('https://ranjithraj.gitlab.io/telugudanam/#/'+h, { waitUntil: 'networkidle', timeout: 90000 }); await p.waitForTimeout(2500);
    await p.screenshot({ path: `${process.argv[2]}/r${i}.png` });
    await p.getByRole('button', { name: 'Explore', exact: true }).last().click(); await p.waitForTimeout(2000);
    await p.screenshot({ path: `${process.argv[2]}/e${i}.png` });
  }
  await b.close();
})();
