// Telugudanam (ranjithraj.gitlab.io/telugudanam) research, Nov 2026.
// Opens each of Telugudanam's five halls from the home page and saves its text, controls and a screenshot (halls.txt, hall0-4.png).
//
//   node tools/site-research/telugudanam-halls.cjs <outdir>
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 540, height: 700 } });
  await p.goto('https://ranjithraj.gitlab.io/telugudanam/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.waitForTimeout(2000);
  const labels = ['ENTER THE HALL','EXPLORE THE HALL','ENTER THE LITERATURE HALL','DISCOVER THE DIASPORA','EXPLORE DIGITAL TELUGU'];
  let out = '';
  for (const [i, l] of labels.entries()) {
    await p.goto('https://ranjithraj.gitlab.io/telugudanam/', { waitUntil: 'networkidle', timeout: 90000 }); await p.waitForTimeout(1500);
    await p.getByText(l, { exact: true }).first().click(); await p.waitForTimeout(3000);
    const url = p.url(), h = await p.evaluate(() => document.body.scrollHeight);
    const txt = await p.evaluate(() => document.body.innerText);
    const ctrls = await p.evaluate(() => [...document.querySelectorAll('button,input,select,[role=tab]')].map(e => e.tagName+' '+(e.getAttribute('aria-label')||e.textContent.trim()).slice(0,40)).slice(0,60));
    out += `\n===== ${l} ${url} h=${h}\n${txt.slice(0,3500)}\n-- controls: ${ctrls.join(' | ')}\n`;
    await p.screenshot({ path: `${process.argv[2]}/hall${i}.png` });
  }
  fs.writeFileSync(process.argv[2]+'/halls.txt', out);
  await b.close();
})();
