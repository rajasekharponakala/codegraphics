// Builds the "what I shipped on GitHub" Instagram Reel from script.json into
// build/<slug>/: a silent, beat-paced montage (add music in Instagram) of the public
// repos created since September 2026, with screenshots of the live GitHub Pages sites
// (assets/, taken at 540×960 @2x) and the upstream GitLab merge requests.
// Same look as ../roundup-2026. Render with `hyperframes render` in the build folder.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { esc } from "../lib/shorts.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const W = 1080;
const H = 1920;
const s = JSON.parse(readFileSync(join(HERE, "script.json"), "utf8"));
const days = JSON.parse(readFileSync(join(HERE, "contributions.json"), "utf8")).days; // [date, count] per day, from git-wrapped.com
const f = (x) => Number(x.toFixed(3));
const clip = (start, end, track) => `data-start="${f(start)}" data-duration="${f(end - start)}" data-track-index="${track}"`;
const B = s.beat; // cuts land on a steady 84 BPM pulse
const ACCENTS = ["#ff5f5f", "#ffb347", "#ffe066", "#7ee081", "#5ec8ff", "#a78bfa", "#f472b6"];

// ---------- timeline ----------
const T = {};
let t = 0;
T.hook = [t, (t += 6 * B)];
T.heat = [t, (t += 7 * B)];
T.wstats = [t, (t += 7 * B)];
T.months = [t, (t += 5 * B)];
T.items = s.items.map(() => [t, (t += 4 * B)]);
T.also = s.also.map(() => [t, (t += 6 * B)]);
T.langs = [t, (t += 6 * B)];
T.up = [t, (t += 7 * B)];
T.wall = [t, (t += 7 * B)];
T.end = [t, (t += 9 * B)];
const total = t;

const out = join(HERE, "build", s.slug);
mkdirSync(out, { recursive: true });
cpSync(join(HERE, "vendor"), join(out, "vendor"), { recursive: true });
cpSync(join(HERE, "assets"), join(out, "assets"), { recursive: true });
cpSync(join(HERE, "github.css"), join(out, "github.css"));

const js = [];
const scenes = [];

// Hook: no entrance on the title, so the first frame works as the cover.
scenes.push(`      <div id="hook" class="scene clip" ${clip(...T.hook, 2)}>
        <div class="kicker">${esc(s.hook.kicker)}</div>
        <h1>${esc(s.hook.title)}</h1>
        <div class="stats">${s.hook.stats.map(([n, l], i) => `<div class="stat" style="--a:${ACCENTS[i * 2]}"><b data-to="${n}">0</b><span>${esc(l)}</span></div>`).join("")}</div>
      </div>`);
js.push(`tl.from("#hook .stat", { opacity: 0, scale: 0.6, duration: 0.4, stagger: ${B}, ease: "back.out(2)" }, ${f(2 * B)});
      document.querySelectorAll("#hook .stat b").forEach((el, i) => { const o = { v: 0 }, to = Number(el.dataset.to);
        tl.to(o, { v: to, duration: 0.6, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(o.v); } }, ${f(2 * B)} + i * ${B}); });`);

// Wrapped 1: the year as a heatmap, one row per month, one square per day.
const level = (n) => (n === 0 ? 0 : n < 2 ? 1 : n < 5 ? 2 : n < 10 ? 3 : 4);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const rows = MONTHS.map((m, k) => {
  const mine = days.filter(([d]) => Number(d.slice(5, 7)) === k + 1);
  return `<div class="hrow"><span>${m}</span>${mine.map(([, n]) => `<i class="l${level(n)}"></i>`).join("")}</div>`;
});
const W_ = s.wrapped;
scenes.push(`      <div id="heat" class="scene clip" ${clip(...T.heat, 2)}>
        <div class="kicker">${esc(W_.source)}</div>
        <h2>${esc(W_.heat.title)}</h2>
        <div class="heat">${rows.join("")}</div>
        <div class="hline">${esc(W_.heat.line)}</div>
      </div>`);
js.push(`tl.from("#heat h2", { opacity: 0, y: 30, duration: 0.4 }, ${f(T.heat[0])});
      tl.from("#heat .hrow", { opacity: 0, x: -30, duration: 0.25, stagger: ${f(B / 4)}, ease: "power2.out" }, ${f(T.heat[0] + B)});
      tl.from("#heat .hline", { opacity: 0, y: 24, duration: 0.4 }, ${f(T.heat[0] + 4.5 * B)});`);

// Wrapped 2: streak and peaks
scenes.push(`      <div id="wstats" class="scene clip" ${clip(...T.wstats, 2)}>
        <div class="kicker">${esc(W_.source)}</div>
        <div class="wlist">${W_.stats.map(([n, l], i) => `<div class="wst" style="--a:${ACCENTS[(i * 2 + 1) % 7]}"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      </div>`);
js.push(`tl.from("#wstats .wst", { opacity: 0, y: 50, duration: 0.4, stagger: ${B}, ease: "back.out(1.5)" }, ${f(T.wstats[0] + 0.2)});`);

// Months
scenes.push(`      <div id="months" class="scene clip" ${clip(...T.months, 2)}>
        <div class="kicker">New repos per month</div>
        <h2>${esc(s.months.title)}</h2>
        <div class="bars">${s.months.bars.map(([m, n], i) => `<div class="bar" style="--a:${ACCENTS[(i + 3) % 7]};--n:${n}"><span>${esc(m)}</span><i></i><b>${n}</b></div>`).join("")}</div>
      </div>`);
js.push(`tl.from("#months h2", { opacity: 0, y: 30, duration: 0.4 }, ${f(T.months[0])});
      tl.from("#months .bar i", { scaleX: 0, duration: 0.5, stagger: ${f(B / 2)}, ease: "power3.out" }, ${f(T.months[0] + B)});
      tl.from("#months .bar b", { opacity: 0, x: -20, duration: 0.3, stagger: ${f(B / 2)} }, ${f(T.months[0] + B + 0.3)});`);

// Featured repos
s.items.forEach((it, i) => {
  const [a, b] = T.items[i];
  const acc = ACCENTS[i % ACCENTS.length];
  const media = it.card
    ? `<div class="media textcard"><b>${esc(it.card[0])}</b><span>${esc(it.card[1])}</span><span>${esc(it.card[2])}</span><em>${esc(it.card[3])}</em></div>`
    : `<div class="media tall"><img src="assets/${it.still}" alt="" /></div>`;
  js.push(`tl.from("#it-${i} .media", { opacity: 0, scale: 1.08, duration: 0.35, ease: "power2.out" }, ${f(a)});
${it.card ? "" : `      tl.fromTo("#it-${i} .media img", { scale: 1 }, { scale: 1.06, duration: ${f(b - a)}, ease: "none" }, ${f(a)});\n`}      tl.from("#it-${i} .meta > *", { opacity: 0, y: 24, duration: 0.3, stagger: 0.08, ease: "power3.out" }, ${f(a + 0.1)});`);
  scenes.push(`      <div id="it-${i}" class="scene clip" ${clip(a, b, 2)} style="--a:${acc}">
        ${media}
        <div class="meta"><span class="date">${esc(it.date)}</span><span class="num">${it.commits} commit${it.commits === 1 ? "" : "s"}</span><b>${esc(it.title)}</b><span class="line">${esc(it.line)}</span></div>
      </div>`);
});

// Also shipped
s.also.forEach((page, p) => {
  const [a] = T.also[p];
  scenes.push(`      <div id="also-${p}" class="scene clip" ${clip(...T.also[p], 2)}>
        <div class="kicker">Also shipped · ${p + 1}/${s.also.length}</div>
        <div class="list">${page.map(([n, l], i) => `<div class="repo" style="--a:${ACCENTS[(i + p * 3) % 7]}"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      </div>`);
  js.push(`tl.from("#also-${p} .repo", { opacity: 0, x: 60, duration: 0.3, stagger: ${f(B / 2)}, ease: "power3.out" }, ${f(a + 0.2)});`);
});

// Wrapped 3: languages (relative sizes from git-wrapped.com) and stars
const maxL = Math.max(...W_.languages.map(([, v]) => v));
scenes.push(`      <div id="langs" class="scene clip" ${clip(...T.langs, 2)}>
        <div class="kicker">Top languages · git-wrapped.com</div>
        <div class="langs">${W_.languages.map(([n, v], i) => `<div class="lang" style="--a:${ACCENTS[i % 7]};--w:${Math.round((v / maxL) * 560)}px"><span>${esc(n)}</span><i></i></div>`).join("")}</div>
        <div class="stars"><b>★ ${esc(W_.stars)}</b><span>stars, all time</span></div>
      </div>`);
js.push(`tl.from("#langs .lang i", { scaleX: 0, duration: 0.45, stagger: ${f(B / 2)}, ease: "power3.out" }, ${f(T.langs[0] + 0.3)});
      tl.from("#langs .stars", { opacity: 0, scale: 0.7, duration: 0.4, ease: "back.out(2)" }, ${f(T.langs[0] + 3.5 * B)});`);

// Upstream MRs
scenes.push(`      <div id="up" class="scene clip" ${clip(...T.up, 2)}>
        <div class="kicker">${esc(s.upstream.kicker)}</div>
        ${s.upstream.mrs.map((m, i) => `<div class="mr mr${i}" style="--a:${i ? "#ffb347" : "#7ee081"}"><span class="st">${esc(m.state)}</span><span class="ref">${esc(m.ref)}</span><b>${esc(m.title)}</b><span>${esc(m.line)}</span></div>`).join("")}
      </div>`);
js.push(`tl.from("#up .kicker", { opacity: 0, y: 30, duration: 0.4 }, ${f(T.up[0])});
      tl.from("#up .mr", { opacity: 0, y: 60, duration: 0.45, stagger: ${f(2 * B)}, ease: "back.out(1.4)" }, ${f(T.up[0] + B)});`);

// Wall
scenes.push(`      <div id="wall" class="scene clip" ${clip(...T.wall, 2)}>
        <div class="kicker">Sep → Dec, in numbers</div>
        <div class="grid">${s.wall.map(([n, l], i) => `<div class="cell" style="--a:${ACCENTS[i]}"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      </div>`);
js.push(`tl.from("#wall .kicker", { opacity: 0, y: 30, duration: 0.4 }, ${f(T.wall[0])});
      tl.from("#wall .cell", { opacity: 0, y: 40, rotation: -4, duration: 0.35, stagger: ${f(B / 1.5)}, ease: "back.out(1.6)" }, ${f(T.wall[0] + B)});`);

// End
scenes.push(`      <div id="end" class="scene clip" ${clip(...T.end, 2)}>
        <div class="big2027">${esc(s.end.kicker)}</div>
        <h2>${esc(s.end.title)}</h2>
        <div class="ask">${esc(s.end.ask)}</div>
      </div>`);
js.push(`tl.from("#end .big2027", { opacity: 0, scale: 0.5, duration: 0.6, ease: "back.out(1.6)" }, ${f(T.end[0])});
      tl.from("#end h2", { opacity: 0, y: 40, duration: 0.5 }, ${f(T.end[0] + 2 * B)});
      tl.from("#end .ask", { opacity: 0, y: 30, duration: 0.5 }, ${f(T.end[0] + 4 * B)});`);

writeFileSync(
  join(out, "index.html"),
  `<!doctype html>
<!-- Generated by build.mjs from script.json. Edit those, not this file. -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <script src="vendor/gsap.min.js"></script>
    <link rel="stylesheet" href="github.css" />
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${f(total)}" data-width="${W}" data-height="${H}">
      <div id="bg" class="clip" ${clip(0, total, 0)}></div>
${scenes.join("\n")}
      <div id="progress" class="clip" ${clip(0, total, 9)}></div>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      tl.fromTo("#progress", { scaleX: 0 }, { scaleX: 1, duration: ${f(total)}, ease: "none" }, 0);
      ${js.join("\n      ")}
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`,
);
console.log(`${s.slug}: ${total.toFixed(1)}s, ${s.items.length} featured repos`);
