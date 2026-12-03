// Builds the 2026 "everything I vibe-coded" Instagram Reel from script.json into
// build/<slug>/: a silent, text-led montage (add music in Instagram) of one real
// frame from every project in this repo. Stills live in assets/ (made by
// stills.sh). Render with `hyperframes render` in the build folder.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { esc } from "../lib/shorts.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const BUILD = join(HERE, "build");
const W = 1080;
const H = 1920;
const s = JSON.parse(readFileSync(join(HERE, "script.json"), "utf8"));
const f = (x) => Number(x.toFixed(3));
const clip = (start, end, track) => `data-start="${f(start)}" data-duration="${f(end - start)}" data-track-index="${track}"`;
const B = s.beat; // cuts land on a steady pulse, so a track added in Instagram can follow it
const ACCENTS = ["#ff5f5f", "#ffb347", "#ffe066", "#7ee081", "#5ec8ff", "#a78bfa", "#f472b6"];

// ---------- timeline ----------
const T = {};
let t = 0;
T.hook = [t, (t += 6 * B)];
T.how = [t, (t += 6 * B)];
T.items = s.items.map(() => [t, (t += 4 * B)]);
T.tools = [t, (t += 7 * B)];
T.wall = [t, (t += 7 * B)];
T.end = [t, (t += 9 * B)];
const total = t;

const out = join(BUILD, s.slug);
mkdirSync(out, { recursive: true });
cpSync(join(HERE, "vendor"), join(out, "vendor"), { recursive: true });
cpSync(join(HERE, "assets"), join(out, "assets"), { recursive: true });
cpSync(join(HERE, "roundup.css"), join(out, "roundup.css"));

const js = [];
const at = (x) => f(x);

// Hook
const hook = `      <div id="hook" class="scene clip" ${clip(...T.hook, 2)}>
        <div class="kicker">${esc(s.hook.kicker)}</div>
        <h1>${esc(s.hook.title)}</h1>
        <div class="stats">${s.hook.stats.map(([n, l], i) => `<div class="stat" style="--a:${ACCENTS[i * 2]}"><b data-to="${n}">0</b><span>${esc(l)}</span></div>`).join("")}</div>
      </div>`;
// The opening frame doubles as the Reel's cover: title already in place.
js.push(`tl.from("#hook .stat", { opacity: 0, scale: 0.6, duration: 0.4, stagger: ${B}, ease: "back.out(2)" }, ${at(2 * B)});
      document.querySelectorAll("#hook .stat b").forEach((el, i) => { const o = { v: 0 }, to = Number(el.dataset.to);
        tl.to(o, { v: to, duration: 0.6, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(o.v); } }, ${at(2 * B)} + i * ${B}); });`);

// How
const how = `      <div id="how" class="scene clip" ${clip(...T.how, 2)}>
        <div class="kicker">How</div>
        <div class="term"><div class="bar"><i></i><i></i><i></i></div><div class="prompt"><span class="typed">${esc(s.how.prompt)}</span><span class="cur">▍</span></div></div>
        <div class="howline">${esc(s.how.line)}</div>
      </div>`;
js.push(`{ const el = document.querySelector("#how .typed"), full = el.textContent, o = { n: 0 }; el.textContent = "";
        tl.to(o, { n: full.length, duration: ${at(3 * B)}, ease: "none", onUpdate: () => { el.textContent = full.slice(0, Math.round(o.n)); } }, ${at(T.how[0] + 0.3)}); }
      tl.from("#how .term", { opacity: 0, y: 40, duration: 0.4 }, ${at(T.how[0])});
      tl.from("#how .howline", { opacity: 0, y: 30, duration: 0.4 }, ${at(T.how[0] + 3.4 * B)});`);

// Items
const items = s.items
  .map((it, i) => {
    const [a, b] = T.items[i];
    const acc = ACCENTS[i % ACCENTS.length];
    let media;
    if (it.card === "swecha")
      media = `<div class="media textcard" style="--a:${acc}"><b>Free medical camps</b><span>54 camps · 11,000+ patients</span><span>Donation appeal · Thanksgiving drive</span><em>Swecha</em></div>`;
    else if (it.pair)
      media = `<div class="media pair">${it.pair.map((p, k) => `<img class="pg pg${k}" src="assets/${p}" alt="" />`).join("")}</div>`;
    else media = `<div class="media ${it.wide ? "wide" : "tall"}"><img src="assets/${it.still}" alt="" /></div>`;
    js.push(`tl.from("#it-${i} .media", { opacity: 0, scale: 1.08, duration: 0.35, ease: "power2.out" }, ${at(a)});
      tl.fromTo("#it-${i} .media img", { scale: 1 }, { scale: 1.06, duration: ${at(b - a)}, ease: "none" }, ${at(a)});
      tl.from("#it-${i} .meta > *", { opacity: 0, y: 24, duration: 0.3, stagger: 0.08, ease: "power3.out" }, ${at(a + 0.1)});`);
    return `      <div id="it-${i}" class="scene clip" ${clip(a, b, 2)} style="--a:${acc}">
        ${media}
        <div class="meta"><span class="date">${esc(it.date)}</span><span class="num">${String(i + 1).padStart(2, "0")}/${s.items.length}</span><b>${esc(it.title)}</b><span class="line">${esc(it.line)}</span></div>
      </div>`;
  })
  .join("\n");

// Tools
const tools = `      <div id="tools" class="scene clip" ${clip(...T.tools, 2)}>
        <div class="kicker">Under the hood</div>
        <div class="chips">${s.tools.map((x, i) => `<span style="--a:${ACCENTS[i % ACCENTS.length]}">${esc(x)}</span>`).join("")}</div>
      </div>`;
js.push(`tl.from("#tools .kicker", { opacity: 0, y: 30, duration: 0.4 }, ${at(T.tools[0])});
      tl.from("#tools .chips span", { opacity: 0, scale: 0.5, duration: 0.3, stagger: ${f(B / 2)}, ease: "back.out(2)" }, ${at(T.tools[0] + B)});`);

// Wall
const wall = `      <div id="wall" class="scene clip" ${clip(...T.wall, 2)}>
        <div class="kicker">2026, in numbers</div>
        <div class="grid">${s.wall.map(([n, l], i) => `<div class="cell" style="--a:${ACCENTS[i]}"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      </div>`;
js.push(`tl.from("#wall .kicker", { opacity: 0, y: 30, duration: 0.4 }, ${at(T.wall[0])});
      tl.from("#wall .cell", { opacity: 0, y: 40, rotation: -4, duration: 0.35, stagger: ${f(B / 1.5)}, ease: "back.out(1.6)" }, ${at(T.wall[0] + B)});`);

// End
const end = `      <div id="end" class="scene clip" ${clip(...T.end, 2)}>
        <div class="big2027">${esc(s.end.kicker)}</div>
        <h2>${esc(s.end.title)}</h2>
        <div class="ask">${esc(s.end.ask)}</div>
      </div>`;
js.push(`tl.from("#end .big2027", { opacity: 0, scale: 0.5, duration: 0.6, ease: "back.out(1.6)" }, ${at(T.end[0])});
      tl.from("#end h2", { opacity: 0, y: 40, duration: 0.5 }, ${at(T.end[0] + 2 * B)});
      tl.from("#end .ask", { opacity: 0, y: 30, duration: 0.5 }, ${at(T.end[0] + 4 * B)});`);

const html = `<!doctype html>
<!-- Generated by build.mjs from script.json. Edit those, not this file. -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <script src="vendor/gsap.min.js"></script>
    <link rel="stylesheet" href="roundup.css" />
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${f(total)}" data-width="${W}" data-height="${H}">
      <div id="bg" class="clip" ${clip(0, total, 0)}></div>
${hook}
${how}
${items}
${tools}
${wall}
${end}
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
`;
writeFileSync(join(out, "index.html"), html);
console.log(`${s.slug}: ${total.toFixed(1)}s, ${s.items.length} projects`);
