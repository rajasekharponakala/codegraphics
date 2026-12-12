// Builds "మాన్యువల్ లేని ఇంజన్" (an open-weights model without its manual), a Telugu
// explainer, from script.json into build/<slug>/: Telugu narration by Piper
// (lib/telugu_tts.py via lib/shorts.mjs), no captions, one animated diagram per
// beat in a dark engine-workshop look, and the Telugu token-budget figures from
// Arimbur, Ghosh & Sam, "The Indic Token Tax in 2026" (arXiv:2611.13058).
// Render with `hyperframes render` in the build folder.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { display, esc, narrate, writeSoundtrack } from "../lib/shorts.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const BUILD = join(HERE, "build");
const W = 1080;
const H = 1920;
const TOP = 600; // first pixel of the diagram area, below the card

const script = JSON.parse(readFileSync(join(HERE, "script.json"), "utf8"));
const f = (x) => Number(x.toFixed(3));
const clip = (start, end, track) => `data-start="${f(start)}" data-duration="${f(end - start)}" data-track-index="${track}"`;

// ---------- scenes: each returns { html, js(from) } ----------

// A simple engine: block, cylinder heads, belt pulleys. Shared by the first two scenes.
const engineSvg = (cls = "") => `<svg class="engine ${cls}" viewBox="0 0 600 420" width="600" height="420">
  <rect x="80" y="150" width="400" height="220" rx="26" class="e-block" />
  ${[0, 1, 2, 3].map((i) => `<rect x="${110 + i * 92}" y="70" width="70" height="100" rx="12" class="e-head" /><rect x="${126 + i * 92}" y="40" width="38" height="40" rx="8" class="e-cap" />`).join("")}
  <circle cx="530" cy="250" r="56" class="e-pulley" /><circle cx="530" cy="250" r="16" class="e-hub" />
  <circle cx="530" cy="370" r="34" class="e-pulley" />
  <path d="M474 250 L496 360" class="e-belt" /><path d="M586 250 L564 370" class="e-belt" />
  ${[0, 1, 2].map((i) => `<rect x="120" y="${200 + i * 50}" width="320" height="18" rx="9" class="e-fin" />`).join("")}
</svg>`;

function engineScene(s, id) {
  return {
    html: `<div class="eng-wrap" style="top:${TOP + 60}px">${engineSvg()}</div>
      <div class="manual" style="top:${TOP + 620}px"><b>యూజర్ మాన్యువల్</b><span>USER MANUAL</span><i>✕</i></div>`,
    js: (from) => `
      tl.from("#${id} .e-head, #${id} .e-cap", { y: -60, opacity: 0, duration: 0.4, stagger: 0.08, ease: "back.out(1.6)" }, ${f(from + 0.3)});
      tl.to("#${id} .e-hub", { rotation: 720, svgOrigin: "530 250", duration: 8, ease: "none" }, ${f(from)});
      tl.from("#${id} .manual", { y: 80, opacity: 0, duration: 0.5, ease: "power3.out" }, ${f(from + 2.2)});
      tl.from("#${id} .manual i", { scale: 3, opacity: 0, duration: 0.4, ease: "back.out(2)" }, ${f(from + 3.2)});`,
  };
}

function researchScene(s, id) {
  return {
    html: `<div class="eng-wrap small" style="top:${TOP + 40}px">${engineSvg("dim")}</div>
      <div class="tool wrench" style="left:620px;top:${TOP + 40}px">🔧</div>
      <div class="tool lens" style="left:120px;top:${TOP + 300}px">🔍</div>
      <div class="chips" style="top:${TOP + 620}px">
        <span class="chip bad">ఫ్యాక్టరీ వివరాలు ✕</span><span class="chip good">ఫైన్-ట్యూనింగ్ ✓</span><span class="chip warn">ముందు పరిశోధన</span>
      </div>`,
    js: (from) => `
      tl.from("#${id} .wrench", { rotation: -60, opacity: 0, duration: 0.6, ease: "back.out(1.6)" }, ${f(from + 0.5)});
      tl.to("#${id} .wrench", { rotation: 25, duration: 0.6, repeat: 5, yoyo: true, ease: "sine.inOut" }, ${f(from + 1.1)});
      tl.from("#${id} .lens", { opacity: 0, duration: 0.4 }, ${f(from + 5)});
      tl.to("#${id} .lens", { x: 520, y: -160, duration: 3, ease: "sine.inOut" }, ${f(from + 5)});
      tl.from("#${id} .chip", { opacity: 0, y: 30, duration: 0.35, stagger: 1.6, ease: "power3.out" }, ${f(from + 1)});`,
  };
}

function weightsScene(s, id) {
  const files = [1, 2, 3, 4].map((i) => `<div class="file" style="top:${TOP + 20 + (i - 1) * 104}px"><b>model-0000${i}-of-00004.safetensors</b><span>${["4.9", "5.0", "4.9", "1.2"][i - 1]} GB</span></div>`).join("");
  const lines = [["architecture", "LlamaForCausalLM"], ["num_hidden_layers", "32"], ["hidden_size", "4096"], ["vocab_size", "128256"]];
  return {
    html: `${files}
      <div class="inspect" style="top:${TOP + 470}px"><div class="ins-h">🔍 config.json <em>ఉదాహరణ</em></div>${lines.map(([k, v]) => `<div class="ins-l"><span>${k}</span><b>${v}</b></div>`).join("")}</div>`,
    js: (from) => `
      tl.from("#${id} .file", { x: -900, duration: 0.5, stagger: 0.35, ease: "power3.out" }, ${f(from + 0.4)});
      tl.from("#${id} .inspect", { opacity: 0, y: 40, duration: 0.5 }, ${f(from + 6)});
      tl.from("#${id} .ins-l", { opacity: 0, x: 40, duration: 0.3, stagger: 0.6 }, ${f(from + 6.6)});`,
  };
}

function tokenizerScene(s, id) {
  const pairs = [["ఆపిల్", "402"], ["తీపిగా", "7181"], ["ఉంది", "935"]];
  return {
    html: `<div class="tk-row words" style="top:${TOP + 60}px">${pairs.map(([w]) => `<span class="tk-w">${w}</span>`).join("")}</div>
      <div class="tk-dict" style="top:${TOP + 290}px">📖 టోకెనైజర్ · డిక్షనరీ</div>
      <div class="tk-row nums" style="top:${TOP + 520}px">${pairs.map(([, n]) => `<span class="tk-n">${n}</span>`).join("")}</div>
      <div class="tk-note" style="top:${TOP + 720}px">మోడల్‌కు కనిపించేది ఈ నంబర్లే · ఉదాహరణ సంఖ్యలు</div>`,
    js: (from) => `
      tl.from("#${id} .tk-w", { opacity: 0, y: -30, duration: 0.35, stagger: 0.3 }, ${f(from + 0.4)});
      tl.from("#${id} .tk-dict", { scaleX: 0, duration: 0.5, ease: "power3.out" }, ${f(from + 6)});
      tl.from("#${id} .tk-n", { opacity: 0, y: -120, duration: 0.45, stagger: 0.4, ease: "back.out(1.5)" }, ${f(from + 11.5)});
      tl.from("#${id} .tk-note", { opacity: 0, duration: 0.4 }, ${f(from + 13)});`,
  };
}

function barsScene(s, id) {
  const max = Math.max(...s.rows.map(([, v]) => v));
  const rows = s.rows
    .map(([name, v], i) => {
      const hl = name === "GPT-4o" ? " hl" : name.startsWith("Sarvam") ? " good" : "";
      return `<div class="br${hl}" style="top:${TOP + 90 + i * 170}px"><span class="br-n">${esc(name)}</span><i style="width:${f((v / max) * 600)}px"></i><b>${v.toFixed(2)}×</b></div>`;
    })
    .join("");
  return {
    html: `<div class="note-top" style="top:${TOP}px">${esc(s.note)}</div>${rows}
      <div class="br-base" style="top:${TOP + 90 + s.rows.length * 170 + 10}px">ఇంగ్లీష్ = 1.00×</div>`,
    js: (from) => `
      tl.from("#${id} .br i", { scaleX: 0, transformOrigin: "left center", duration: 0.6, stagger: 0.25, ease: "power3.out" }, ${f(from + 0.6)});
      tl.from("#${id} .br b", { opacity: 0, duration: 0.3, stagger: 0.25 }, ${f(from + 1)});
      tl.to("#${id} .br.hl, #${id} .br.good", { scale: 1.04, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${f(from + 9)});`,
  };
}

function windowScene(s, id) {
  const rows = s.rows
    .map(([te, sub, frac], i) => {
      const lines = Array.from({ length: 10 }, (_, k) => `<u style="width:${[92, 80, 88, 70, 95, 84, 76, 90, 66, 86][k]}%"></u>`).join("");
      return `<div class="win" style="left:${40 + i * 340}px;top:${TOP + 60}px"><div class="win-h">${esc(te)}</div><div class="win-b"><div class="win-fill" data-frac="${frac}" style="height:${f(frac * 100)}%">${lines}</div></div><b>${Math.round(frac * 100)}%</b><span>${esc(sub)}</span></div>`;
    })
    .join("");
  return {
    html: `${rows}<div class="note-bot" style="top:${TOP + 900}px">ఒకే కాంటెక్స్ట్ విండోలో పట్టే టెక్స్ట్ = 1 ÷ టోకెన్ నిష్పత్తి</div>`,
    js: (from) => `
      tl.from("#${id} .win", { opacity: 0, y: 40, duration: 0.4, stagger: 0.3 }, ${f(from + 0.3)});
      tl.from("#${id} .win-fill", { scaleY: 0, transformOrigin: "bottom center", duration: 1, stagger: 1.4, ease: "power2.out" }, ${f(from + 1.5)});
      tl.from("#${id} .win b", { opacity: 0, duration: 0.3, stagger: 1.4 }, ${f(from + 2.2)});`,
  };
}

function countScene(s, id) {
  const rows = s.rows
    .map(([name, n], i) => `<div class="cnt" style="top:${TOP + 60 + i * 300}px"><div class="cnt-h"><span>${esc(name)}</span><b data-to="${n}">≈ 0</b></div><div class="cnt-g">${Array.from({ length: n }, () => "<i></i>").join("")}</div></div>`)
    .join("");
  return {
    html: `${rows}<div class="note-bot" style="top:${TOP + 960}px">${esc(s.note)}</div>`,
    js: (from) => `
      tl.from("#${id} .cnt", { opacity: 0, duration: 0.3, stagger: 2.2 }, ${f(from + 0.3)});
      document.querySelectorAll("#${id} .cnt").forEach((row, i) => {
        tl.from(row.querySelectorAll(".cnt-g i"), { scale: 0, duration: 0.12, stagger: 0.025, ease: "back.out(2)" }, ${f(from + 0.4)} + i * 2.2);
        const b = row.querySelector("b"), o = { v: 0 }, to = Number(b.dataset.to);
        tl.to(o, { v: to, duration: 1.2, ease: "power1.out", onUpdate: () => { b.textContent = "≈ " + Math.round(o.v); } }, ${f(from + 0.4)} + i * 2.2);
      });`,
  };
}

function costScene(s, id) {
  const max = Math.max(...s.rows.flatMap(([, a, b]) => [a, b]));
  const inr = (k) => "₹" + Math.round(k * 1000).toLocaleString("en-IN");
  const groups = s.rows
    .map(([model, en, te], i) => `<div class="cg" style="top:${TOP + 40 + i * 400}px"><div class="cg-h">${esc(model)} · నెలకు</div>
        <div class="cb en"><span>ఇంగ్లీష్</span><i style="width:${f(Math.max(0.02, en / max) * 640)}px"></i><b>${inr(en)}</b></div>
        <div class="cb te"><span>తెలుగు</span><i style="width:${f(Math.max(0.02, te / max) * 640)}px"></i><b>${inr(te)}</b></div></div>`)
    .join("");
  return {
    html: `${groups}<div class="note-bot" style="top:${TOP + 860}px">${esc(s.note)}</div>`,
    js: (from) => `
      tl.from("#${id} .cg", { opacity: 0, y: 30, duration: 0.4, stagger: 6 }, ${f(from + 0.3)});
      tl.from("#${id} .cb i", { scaleX: 0, transformOrigin: "left center", duration: 0.8, stagger: 1.2, ease: "power3.out" }, ${f(from + 3)});
      tl.from("#${id} .cb b", { opacity: 0, duration: 0.3, stagger: 1.2 }, ${f(from + 3.6)});`,
  };
}

function lessonScene(s, id) {
  const items = [["🧮", "మీ తెలుగు టెక్స్ట్ → టోకెన్ల సంఖ్య"], ["💰", "తక్కువ టోకెన్లు = తక్కువ ఖర్చు"], ["🪟", "తక్కువ టోకెన్లు = ఎక్కువ కాంటెక్స్ట్"]];
  return {
    html: `<div class="code" style="top:${TOP + 20}px"><span class="c-k">tokens</span> = tokenizer.encode(<span class="c-s">"మీ తెలుగు టెక్స్ట్"</span>)<br/><span class="c-k">print</span>(len(tokens))</div>
      ${items.map(([ic, t], i) => `<div class="li" style="top:${TOP + 330 + i * 170}px"><i>${ic}</i><b>${esc(t)}</b></div>`).join("")}`,
    js: (from) => `
      tl.from("#${id} .code", { opacity: 0, y: 30, duration: 0.5 }, ${f(from + 0.3)});
      tl.from("#${id} .li", { opacity: 0, x: 60, duration: 0.4, stagger: 1.8, ease: "power3.out" }, ${f(from + 3)});`,
  };
}

function templateScene(s, id) {
  return {
    html: `<div class="pr bad" style="top:${TOP + 30}px"><div class="pr-h">ఇలా అడిగితే ✕</div><div class="pr-q">తెలంగాణ రాజధాని ఏది?</div><div class="pr-a">… ఏది? ఏది? ఏది? …</div></div>
      <div class="pr good" style="top:${TOP + 480}px"><div class="pr-h">మోడల్ పద్ధతిలో ✓</div><div class="pr-q"><span class="tag">[USER]</span> తెలంగాణ రాజధాని ఏది?<br/><span class="tag">[ASSISTANT]</span></div><div class="pr-a">హైదరాబాద్.</div></div>
      <div class="note-bot" style="top:${TOP + 960}px">ఉదాహరణ · ప్రతి మోడల్‌కు దాని సొంత చాట్ పద్ధతి ఉంటుంది</div>`,
    js: (from) => `
      tl.from("#${id} .pr.bad", { opacity: 0, x: -80, duration: 0.45 }, ${f(from + 0.5)});
      tl.from("#${id} .pr.bad .pr-a", { opacity: 0, duration: 0.3 }, ${f(from + 2.5)});
      tl.from("#${id} .pr.good", { opacity: 0, x: 80, duration: 0.45 }, ${f(from + 6)});
      tl.from("#${id} .pr .tag", { scale: 1.6, color: "#ffffff", duration: 0.5, stagger: 0.5 }, ${f(from + 6.6)});
      tl.from("#${id} .pr.good .pr-a", { opacity: 0, y: 20, duration: 0.35 }, ${f(from + 9)});`,
  };
}

function basechatScene(s, id) {
  return {
    html: `<div class="bc-q" style="top:${TOP + 10}px">తెలంగాణ రాజధాని ఏది?</div>
      <div class="bc" style="left:40px;top:${TOP + 180}px"><div class="bc-h">బేస్ మోడల్ · ఆటో-కంప్లీట్</div><p>తెలంగాణ రాజధాని ఏది? <mark>ఆంధ్రప్రదేశ్ రాజధాని ఏది? కర్ణాటక రాజధాని ఏది?</mark></p><em>వాక్యాన్ని కొనసాగిస్తుంది</em></div>
      <div class="bc chat" style="left:560px;top:${TOP + 180}px"><div class="bc-h">చాట్ మోడల్</div><p><mark>తెలంగాణ రాజధాని హైదరాబాద్.</mark></p><em>సమాధానం చెబుతుంది</em></div>
      <div class="note-bot" style="top:${TOP + 960}px">ఉదాహరణ సమాధానాలు</div>`,
    js: (from) => `
      tl.from("#${id} .bc-q", { opacity: 0, y: -20, duration: 0.35 }, ${f(from + 0.3)});
      tl.from("#${id} .bc", { opacity: 0, y: 50, duration: 0.45, stagger: 3.2, ease: "power3.out" }, ${f(from + 1.2)});
      tl.from("#${id} .bc mark", { opacity: 0, duration: 0.5, stagger: 3.2 }, ${f(from + 2)});`,
  };
}

const layers = (n, chips) =>
  Array.from({ length: n }, (_, i) => `<div class="ly" style="top:${TOP + 60 + i * 120}px"><span>లేయర్ ${i + 1}</span>${chips ? '<i class="lchip"></i>' : ""}</div>`).join("");

function loraScene(s, id) {
  return {
    html: `${layers(6, false)}<div class="ice" style="top:${TOP + 40}px;height:${6 * 120}px">❄ ఫ్రీజ్</div>
      <div class="chip-big" style="top:${TOP + 300}px"><b>LoRA</b><span>చిన్న చిప్</span></div>
      <div class="note-bot" style="top:${TOP + 900}px">అసలు వెయిట్స్ మారవు · చిప్ మాత్రమే కొత్తది</div>`,
    js: (from) => `
      tl.from("#${id} .ly", { opacity: 0, x: -60, duration: 0.3, stagger: 0.15 }, ${f(from + 0.3)});
      tl.from("#${id} .ice", { opacity: 0, duration: 0.8 }, ${f(from + 9)});
      tl.from("#${id} .chip-big", { x: 500, opacity: 0, duration: 0.7, ease: "back.out(1.3)" }, ${f(from + 13)});`,
  };
}

function lora2Scene(s, id) {
  return {
    html: `${layers(6, true)}<div class="ice faint" style="top:${TOP + 40}px;height:${6 * 120}px"></div>
      <div class="lr" style="top:${TOP + 800}px"><span>లెర్నింగ్ రేట్</span><div class="lr-t"><i></i></div><b>నెమ్మదిగా</b></div>
      <div class="note-bot" style="top:${TOP + 960}px">చిప్‌లు అన్ని ముఖ్య భాగాలకు · అవి మాత్రమే నేర్చుకుంటాయి</div>`,
    js: (from) => `
      tl.from("#${id} .lchip", { scale: 0, opacity: 0, duration: 0.35, stagger: 0.35, ease: "back.out(2)" }, ${f(from + 1)});
      tl.to("#${id} .lchip", { boxShadow: "0 0 40px #ffb547", duration: 0.6, yoyo: true, repeat: 7, ease: "sine.inOut" }, ${f(from + 4)});
      tl.from("#${id} .lr", { opacity: 0, y: 30, duration: 0.4 }, ${f(from + 9)});
      tl.from("#${id} .lr-t i", { scaleX: 0, transformOrigin: "left center", duration: 3, ease: "none" }, ${f(from + 9.5)});`,
  };
}

const SCENES = { engine: engineScene, research: researchScene, weights: weightsScene, tokenizer: tokenizerScene, bars: barsScene, window: windowScene, count: countScene, cost: costScene, lesson: lessonScene, template: templateScene, basechat: basechatScene, lora: loraScene, lora2: lora2Scene };

// ---------- narration and timing ----------

const out = join(BUILD, script.slug);
mkdirSync(out, { recursive: true });
cpSync(join(HERE, "vendor"), join(out, "vendor"), { recursive: true });
cpSync(join(HERE, "explainer.css"), join(out, "explainer.css"));

const segments = [
  { kind: "intro", text: script.hook.say, ...script.hook },
  ...script.beats.map((b) => ({ kind: "beat", text: b.say, ...b })),
  { kind: "outro", text: script.outro },
];
const { endStart, total } = narrate(segments, { voice: script.voice, speed: script.speed, teVoice: script.teVoice, cacheDir: join(BUILD, ".tts") });
writeSoundtrack(segments, total, out, { music: script.music, seed: script.seed });

const scenes = segments.slice(0, -1).map((seg, i) => ({
  ...seg,
  from: i === 0 ? 0 : seg.start - 0.2,
  to: i === segments.length - 2 ? endStart : segments[i + 1].start - 0.2,
}));
const parts = scenes.map((sc, i) => ({ id: `scene-${i}`, sc, ...SCENES[sc.scene.type](sc.scene, `scene-${i}`) }));

const sceneHtml = parts.map((p) => `      <div id="${p.id}" class="scene clip" ${clip(p.sc.from, p.sc.to, 2)}>\n        ${p.html}\n      </div>`).join("\n");
const sceneJs = parts.map((p, i) => (i > 0 ? `\n      tl.from("#${p.id}", { opacity: 0, duration: 0.3 }, ${f(p.sc.from)});` : "") + p.js(p.sc.from)).join("");

const PARTS = { 1: "1 · భాగాలు", tax: "1 · తెలుగు టోకెన్లు", 2: "2 · టెస్ట్ డ్రైవ్", 3: "3 · LoRA" };
const cards = scenes
  .map((sc, i) => {
    const big = display(sc.big);
    const size = big.length <= 14 ? 100 : big.length <= 22 ? 84 : 72;
    return `      <div id="card-${i}" class="card part-${sc.part ?? "intro"} clip" ${clip(sc.from, sc.to, 10)}>
        <div class="card-label">${sc.part ? `<em>${esc(PARTS[sc.part])}</em>` : ""}${esc(display(sc.label))}</div>
        <div class="card-big" style="font-size:${size}px">${esc(big)}</div>
      </div>`;
  })
  .join("\n");
// The paper's figures carry their source on screen.
const sources = scenes
  .map((sc, i) => (sc.part === "tax" && sc.scene.type !== "lesson" ? `      <div class="source clip" ${clip(sc.from, sc.to, 12)}>మూలం: ${esc(script.source)}</div>` : ""))
  .filter(Boolean)
  .join("\n");

const e = script.end;
const html = `<!doctype html>
<!-- Generated by build.mjs from script.json. Edit those, not this file. -->
<html lang="te">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <script src="vendor/gsap.min.js"></script>
    <link rel="stylesheet" href="explainer.css" />
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${f(total)}" data-width="${W}" data-height="${H}">
      <div id="bg" class="clip" ${clip(0, total, 0)}></div>
${sceneHtml}
${cards}
${sources}
      <div id="progress-track" class="clip" ${clip(0, endStart, 6)}></div>
      <div id="progress" class="clip" ${clip(0, endStart, 7)}></div>
      <div id="end-card" class="clip" ${clip(endStart, total, 30)}>
        <div class="end-title">${esc(e.title)}</div>
        ${e.steps.map(([n, t, sub]) => `<div class="end-step"><i>${esc(n)}</i><div><b>${esc(t)}</b><span>${esc(sub)}</span></div></div>`).join("")}
        <div class="end-ask">${esc(e.ask)}</div>
        <div class="end-src">టోకెన్ గణాంకాలు: ${esc(script.source)}</div>
      </div>
      <audio id="soundtrack" src="soundtrack.wav" ${clip(0, total, 50)}></audio>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      const endStart = ${f(endStart)};
      tl.fromTo("#progress", { scaleX: 0 }, { scaleX: 1, duration: endStart, ease: "none" }, 0);
${scenes.slice(1).map((sc, i) => `      tl.from("#card-${i + 1}", { y: -40, opacity: 0, duration: 0.4, ease: "power3.out" }, ${f(sc.from)});`).join("\n")}
${sceneJs}
      tl.from("#end-card > *", { y: 30, opacity: 0, duration: 0.45, stagger: 0.2, ease: "power3.out" }, endStart);
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`;
writeFileSync(join(out, "index.html"), html);
console.log(`${script.slug}: ${total.toFixed(1)}s, ${scenes.length} scenes`);
