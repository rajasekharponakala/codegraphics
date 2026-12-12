# codegraphics

Videos rendered from code by GitHub Actions (see [REPRODUCE.md](REPRODUCE.md) to rebuild them: `scripts/setup.sh`, then `scripts/render.sh <project>`), using
[HyperFrames](https://github.com/heygen-com/hyperframes) (HTML → video) and
[Remotion](https://github.com/remotion-dev/remotion) (React → video).

## Layout

| Path | What it is |
| --- | --- |
| `hyperframes/release-card/` | 8s release announcement card. Text and accent color are HyperFrames variables. |
| `hyperframes/shorts-roots-of-capitalism/` | 6-part YouTube Shorts series (1080×1920, 54–60s each) with voiceover, word-timed captions and maps. `script.json` holds the narration and map scenes; `build.mjs` turns it into one composition per part. |
| `hyperframes/shorts-papers/` | "Papers, explained" Shorts: one per landmark paper, narrated in ASD-STE100 Simplified Technical English with redrawn neo-brutalist diagrams. Episode 1: *Attention Is All You Need*. |
| `hyperframes/campaign-gsr864e/` | G.S.R. 864(E) campaign video: photo-led scenes from the campaign page, Indian English voice. Post text and photo credits in `POST.md`. |
| `hyperframes/explainer-india-poverty/` | India poverty data explainer from the World Bank's Poverty & Equity Brief (October 2026): redrawn charts, Indian English voice. Sources table and post kit in `POST.md`. |
| `hyperframes/explainer-weight-space/` | Explainer of "Sparks of Weight-Space Programming" (MIT CSAIL blog post, Nov 2026): a dark weight-inspector look in the post's own fonts, with its caveats kept. Sources and post kit in `POST.md`. |
| `hyperframes/explainer-weight-space/script-qwengpu.json` | Explainer of qgpu ("Qwen runs CUDA"): a SIMT GPU compiled into Qwen3.5-2B's weights, in the same dark engine with qgpu's blue. Sources and post kit in `POST-qwengpu.md`. |
| `hyperframes/explainer-masala-lab/` | Walkthrough Short of Masala Lab Atlas (rajasekharponakala.github.io/scicook): the site's tools recorded in use with a real mouse (`record.cjs`, Chrome screencast at 2x), framed in the site's neobrutalist look. Post kit in `POST.md`. |
| `hyperframes/explainer-ai-workbench/` | Pitch Short for the AI Workbench Workshop (Build Your Own Harness): animated diagrams of the FOSS stack, MCP, skills, code graphs and AI-era research, in a dark workbench look. Post kit in `POST.md`. |
| `hyperframes/campaign-medical-camps/` | Donation campaign for Swecha's monthly free medical camps: the camp's photos with slow camera moves, stat cards from Swecha's 2026 proposal, CTA ehrs.peoples-health.in/donate; plus a Thanksgiving version (`script-thanks.json`) with polaroid, mosaic, split, pan and wipe shots and the new `warm` music style in `lib/music.py`; and a five-year milestone version (`script-5years.json`, 73 s) recruiting volunteers, doctors and donors, with a "5 years" medallion, counting-up numbers and join tiles. Photos are kept out of git (patients). Post kit in `POST.md`. |
| `hyperframes/explainer-volunteer-compute/` | Landscape explainer of Swecha's Corpus Volunteer Compute for its README: pilot numbers, CPU/NPU-first design, queue-and-lease protocol, laptop guard, training paths, scale-up, AGPL. `README-snippet.md` has the embed; sources in `NOTES.md`. |
| `hyperframes/explainer-early-indians/` | Walkthrough Short of the Early Indians atlas (rajasekharponakala.github.io/history): the atlas recorded in use, framed in the site's own look, opening with Tony Joseph's book. Post kit in `POST.md`. |
| `hyperframes/explainer-telugudanam/` | Walkthrough Short of Telugudanam, an online museum of the Telugu language (ranjithraj.gitlab.io/telugudanam): its five halls recorded in use, in the site's own look. Post kit in `POST.md`. |
| `hyperframes/explainer-telugu-findings/` | Explainer of what Telugudanam's five modules find (script, language, literature, diaspora, digital), three findings each as animated diagrams in the site's look. Sources in `POST.md`. `script-bilingual.json` is a 47 s test of mixed narration: English lines by Kokoro, Telugu lines by Piper (`lib/telugu_tts.py`). |
| `hyperframes/explainer-pulmonology/` | Landscape lecture explainer for faculty: pulmonology core physiology (ventilation, perfusion, diffusion, V/Q) as schematic diagrams. Values and checks in `NOTES.md`. |
| `hyperframes/explainer-food-politics/` | Content explainer of Plate & Power (rajasekharponakala.github.io/foodpolitcs), the companion to Dr Sylvia Karpagam's The Meat of the Matter: access, nutrients, myths, school meals and trade-offs, with evidence types labelled. Sources in `POST.md`. |
| `hyperframes/explainer-open-weights-te/` | Telugu explainer (3:46, Piper Telugu voice, no captions): an open-weights model as an engine without its manual (weights, tokenizer, test drives, LoRA), with Telugu token-budget figures from "The Indic Token Tax in 2026" (arXiv:2611.13058). Sources in `POST.md`. |
| `hyperframes/roundup-2026/` | Silent Instagram Reel rounding up everything made in this repo in 2026: one real frame per project, beat-paced for a track added in Instagram. `stills.sh` regenerates the frames. |
| `hyperframes/github-2026/` | Silent Instagram Reel of 2026 on GitHub: GitHub Wrapped stats (contribution heatmap, streak, languages), then the 30 public repos created September–December: screenshots of the 14 live sites, the rest as a list, and the upstream GitLab merge requests. Same beat-paced look as the roundup. |
| `print/ai-workbench-brochure/` | Two-page A4 brochure for the Build Your Own Harness workshop, with the Swecha logo: `brochure.html` printed to `brochure.pdf` by `node build.cjs` (Chromium). No registration box. A first-year edition (`brochure-first-year.html`, `node build.cjs brochure-first-year`) uses beginner language and study-skills framing. |
| `print/gitlab-19-6-story/` | Instagram story (1080×1920) celebrating the CITATION.cff contribution credited in the GitLab 19.6 release notes, in GitLab's colours with the GitLab logo from docs.gitlab.com. `node build.cjs` renders the PNG. |
| `scripts/` | `setup.sh` (one-time install) and `render.sh <project>` (build and render any video). |
| `tools/` | Research, data-collection, voice-tuning and QA scripts used while making the videos (not needed to render). |
| `docs/` | [`TOOLS.md`](docs/TOOLS.md): the whole toolchain and an index of every script; `reports/`: the Kokoro Indian English and Telugu TTS reports. |
| `hyperframes/lib/` | Shared Shorts machinery: Kokoro voiceover, caption timing, music bed (`music.py`), ducking and loudness. |
| `remotion/src/TitleCard.tsx` | 5s animated title card. Text and colors are Zod-typed props. |
| `scripts/release-variables.mjs` | Turns a GitHub release (tag, name, bullet points) into release-card variables. |
| `.github/actions/setup-hyperframes/` | Shared setup: Node 22, FFmpeg, npm deps, render browser. |

## Workflows

| Workflow | Trigger | Output |
| --- | --- | --- |
| **Render Remotion video** (`render-remotion.yml`) | Actions tab → Run workflow, fill in title/subtitle/colors | `remotion-video` artifact (MP4) |
| **Release video** (`release-video.yml`) | Publishing a GitHub release, or run manually with a tag | MP4 attached to the release, plus an artifact |
| **Render Shorts** (`render-shorts.yml`) | Push to `hyperframes/shorts-roots-of-capitalism/`, or run manually (choose style and part) | `shorts-roots-of-capitalism` artifact with one MP4 per part |
| **Render paper Shorts** (`render-papers.yml`) | Push to `hyperframes/shorts-papers/`, or run manually (choose episode) | `shorts-papers` artifact with one MP4 per episode |
| **Video lint** (`video-lint.yml`) | Pull requests touching `hyperframes/` or `remotion/` | Fails on HyperFrames lint/check errors or Remotion type errors; uploads key frames and a still |

The release video uses the first three `-`/`*` bullet points of the release notes as highlights
(GitHub's auto-generated notes work as-is).

## Shorts: The Roots of Capitalism

Adapted from *The Roots of Capitalism: Slavery and the Sugar Trade* by Prabir Purkayastha
(Tricontinental: Institute for Social Research, Studies on Historical Materialism no. 1), which is
licensed [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Every figure in
`script.json` is taken from the study; each video ends with the attribution card. The NonCommercial
term means these Shorts must not be monetized.

### How a Short is built

`node build.mjs [--part N] [--style glass|brutal]` writes `build/<slug>/` for each part:

- **Voiceover**: each segment's `say` text is spoken by Kokoro (`hyperframes tts`, voice `bm_george`).
  Years use `{1226|twelve twenty-six}`: captions show the first form, the voice reads the second.
- **Music**: `../lib/music.py` composes an original ambient bed per part (D minor pad, drone and bells; seeded,
  so each part has its own variation). A sidechain compressor ducks it about 16 dB under the voice and
  lets it rise in the pauses and over the end card. Set `"music": false` in `script.json` to drop it,
  or change `gainDb` to rebalance. The final mix is normalised to -14 LUFS for YouTube.
- **Timing**: every beat lasts as long as its narration, so editing text re-times the video.
- **Captions**: word-by-word, pinned to the pauses detected in the audio; words within a clause are
  spaced by syllables.
- **Maps**: Natural Earth 1:50m data in the Mollweide projection (the study's own choice over Mercator).
  A beat's `map` sets the view box `[west, south, east, north]`, the `points` to pin (see `PLACES` in
  `build.mjs`) and `routes` drawn between them.
- **Style**: `glass` (frosted cards over the map) or `brutal` (flat colour, thick outlines, hard shadows),
  defined in `shorts.css`.

Kokoro needs Python with `pip install kokoro-onnx soundfile`; point `HYPERFRAMES_PYTHON` at that
interpreter.

## Local development

```bash
# HyperFrames (Node 22+, FFmpeg)
cd hyperframes && npm install
npm run lint && npm run check
cd release-card && npx hyperframes preview
npx hyperframes render --variables '{"version":"v1.0.0","title":"Hello"}' --output out.mp4
cd ../shorts-roots-of-capitalism && node build.mjs --part 1 && (cd build/01-sugar-built-capitalism && npx hyperframes preview)

# Remotion
cd remotion && npm install
npm run studio
npx remotion render TitleCard out/video.mp4 --props='{"titleText":"Hello"}'
```

Remotion requires a company license for commercial use by teams above its free-tier size; see
[remotion.dev/license](https://www.remotion.dev/license). HyperFrames is Apache-2.0.
