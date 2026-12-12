# Reproducing the videos

Two ways: reuse this repository with the scripts below (minutes), or rebuild the pipeline from
scratch with an AI coding agent using the prompt in Option B.

## Option A: reuse this repository

Requirements: Node 22+, FFmpeg, Python 3.10+, and about 2 GB of disk.

```bash
git clone https://github.com/rajasekharponakala/codegraphics.git
cd codegraphics
scripts/setup.sh                 # once: npm packages, .venv with Kokoro, render browser, voice model
scripts/render.sh campaign       # then any project below
```

| Command | Video | Source to edit | Output |
|---|---|---|---|
| `scripts/render.sh campaign` | G.S.R. 864(E) campaign video (59 s, Indian English voice) | `hyperframes/campaign-gsr864e/script.json` | `hyperframes/campaign-gsr864e/renders/` |
| `scripts/render.sh poverty` | India poverty data explainer (59 s, World Bank brief) | `hyperframes/explainer-india-poverty/script.json` | `hyperframes/explainer-india-poverty/renders/` |
| `scripts/render.sh weights` | Weight-Space Programming explainer: 59 s version and full 2-minute version of all eight experiments | `hyperframes/explainer-weight-space/script.json`, `script-full.json` | `hyperframes/explainer-weight-space/renders/` |
| `scripts/render.sh qwengpu` | qgpu explainer: a GPU compiled into Qwen's weights (84 s) | `hyperframes/explainer-weight-space/script-qwengpu.json` | `hyperframes/explainer-weight-space/renders/` |
| `scripts/render.sh camps` | Swecha free medical camps donation Short (55 s), Thanksgiving donation-drive version (57 s: appeal to individuals and companies, 8 photo animation styles, warm major-key music) and five-year milestone version (73 s: join as a volunteer, doctor or donor), Indian English voice | `hyperframes/campaign-medical-camps/script.json`, `script-thanks.json`, `script-5years.json`; photos (`assets/photos/p01–p19.jpg`) are not in git | `hyperframes/campaign-medical-camps/renders/` |
| `scripts/render.sh foodpolitics` | Plate & Power (2:21, Indian English voice): the arguments and evidence of The Meat of the Matter as diagrams, not a site tour | `hyperframes/explainer-food-politics/script.json` | `hyperframes/explainer-food-politics/renders/` |
| `scripts/render.sh openweights` | Open-weights models without a manual (3:46, Telugu voice, no captions): weights, tokenizer, test drives, LoRA, with Telugu token-tax figures from arXiv:2611.13058 | `hyperframes/explainer-open-weights-te/script.json` | `hyperframes/explainer-open-weights-te/renders/` |
| `scripts/render.sh pulmonology` | Pulmonology lecture explainer (2:19, landscape, British English voice): ventilation, perfusion, diffusion and V/Q matching | `hyperframes/explainer-pulmonology/script.json` | `hyperframes/explainer-pulmonology/renders/` |
| `scripts/render.sh telugufindings` | Telugudanam findings explainer (2:36, Indian English voice): three findings from each of the five modules, as animated diagrams | `hyperframes/explainer-telugu-findings/script.json` | `hyperframes/explainer-telugu-findings/renders/` |
| `scripts/render.sh telugudanam` | Telugudanam museum walkthrough (76 s, Indian English voice): the five halls recorded in use, ending with a call to try the exhibits | `hyperframes/explainer-telugudanam/script.json`; re-record clips with `record.cjs` (needs network access to the site) | `hyperframes/explainer-telugudanam/renders/` |
| `scripts/render.sh earlyindians` | Early Indians atlas walkthrough (71 s, British English voice): screen recordings of the atlas, opening with Tony Joseph's book | `hyperframes/explainer-early-indians/script.json`; re-record clips with `record.cjs` | `hyperframes/explainer-early-indians/renders/` |
| `scripts/render.sh volunteer` | Corpus Volunteer Compute explainer (landscape 1920×1080, about 1:44, Indian English voice) for the project README | `hyperframes/explainer-volunteer-compute/script.json` | `hyperframes/explainer-volunteer-compute/renders/` |
| `scripts/render.sh workbench` | AI Workbench Workshop pitch (88 s, US English voice): animated harness, MCP, skills, code-graph and research scenes | `hyperframes/explainer-ai-workbench/script.json` | `hyperframes/explainer-ai-workbench/renders/` |
| `scripts/render.sh masala` | Masala Lab Atlas walkthrough (79 s, Indian English voice) and 44 s teaser opening with Krish Ashok's book (US English voice): screen recordings of the site's tools | `hyperframes/explainer-masala-lab/script.json`, `script-glimpse.json`; re-record clips with `record.cjs` | `hyperframes/explainer-masala-lab/renders/` |
| `scripts/render.sh telugufindings --script script-bilingual.json` | 47 s bilingual test: English lines by Kokoro, Telugu lines by Piper (`lib/telugu_tts.py`) | `hyperframes/explainer-telugu-findings/script-bilingual.json` | `hyperframes/explainer-telugu-findings/renders/` |
| `scripts/render.sh roundup` | 2026 roundup Reel (1:11, silent): one real frame from each project, cut on an 84 BPM pulse | `hyperframes/roundup-2026/script.json`; frames in `assets/` (regenerate with `stills.sh`) | `hyperframes/roundup-2026/renders/` |
| `scripts/render.sh github` | GitHub projects Reel (1:21, silent): GitHub Wrapped stats, 30 repos created Sep–Dec 2026, live-site screenshots, upstream GitLab MRs | `hyperframes/github-2026/script.json`, `contributions.json`; data in `data/` (regenerate with `tools/github/`) | `hyperframes/github-2026/renders/` |
| `scripts/render.sh papers` | "Papers, explained" Shorts, episodes 1–4 | `hyperframes/shorts-papers/script.json` | `hyperframes/shorts-papers/renders/` |
| `scripts/render.sh papers --episode 2` | One episode | | |
| `scripts/render.sh roots` | Roots of Capitalism Shorts, parts 1–6 | `hyperframes/shorts-roots-of-capitalism/script.json` | `hyperframes/shorts-roots-of-capitalism/renders/` |
| `scripts/render.sh roots --part 1 --style brutal` | One part, other style | | |
| `scripts/render.sh release-card '{"version":"v1.0.0","title":"Hello"}'` | 8 s release card | `hyperframes/release-card/index.html` | `hyperframes/release-card/renders/` |
| `scripts/render.sh remotion '{"titleText":"Hello"}'` | Remotion title card | `remotion/src/TitleCard.tsx` | `remotion/out/video.mp4` |

Each narrated project's `build.mjs` turns `script.json` into one HyperFrames composition per
video under `build/` (voiceover, captions, music, scenes); `render.sh` lints and renders each one.
Rendering takes about 2–4 minutes per minute of video on a 4-core machine.

Prints are rendered with Chromium (Playwright) from HTML:

| Command | Output | Source to edit |
|---|---|---|
| `cd print/ai-workbench-brochure && node build.cjs` | `brochure.pdf` (2-page A4, Build Your Own Harness workshop, Swecha logo) and page PNGs | `brochure.html` |
| `cd print/ai-workbench-brochure && node build.cjs brochure-first-year` | `brochure-first-year.pdf`: the same workshop for first-year undergraduates | `brochure-first-year.html` |
| `cd print/gitlab-19-6-story && node build.cjs` | `gitlab-19-6-story.png` (1080×1920 Instagram story) | `story.html` |

Notes:

- **Voice.** Kokoro runs locally. The campaign uses `"accent": "indian"`: `hyperframes/lib/indian_tts.py`
  rewrites the pronunciation with Indian English features for the Indian voice `hf_alpha`. If a word
  sounds wrong, add a `{shown|spoken}` override in `script.json`, e.g. `{1998|nineteen ninety-eight}`.
- **Telugu voice.** Telugu-script lines go to Piper (`hyperframes/lib/telugu_tts.py`, voices
  `padmavathi` and `venkatesh`, CC-BY-4.0, trained on AI4Bharat IndicVoices-R; credit them). The
  voice files download once from huggingface.co into `~/.cache/piper/te`. Write Telugu narration
  natively in Telugu: a word-for-word translation of English sounds right but reads wrong.
- **Silent Reels** (`roundup`, `github`) have no voice or music on purpose: add a track in
  Instagram. Their first frame has no entrance animation so it works as the cover.
- **Medical-camp photos** show patients: they are gitignored, and need the camp's consent check
  before any video with them is posted.
- **First run downloads** the Kokoro model (~330 MB) and the render browser. Remotion downloads its
  own Chrome on its first render.
- **Campaign photos** are CC BY-SA / CC0 from Wikimedia Commons; credits are in
  `hyperframes/campaign-gsr864e/POST.md`, and the video must be shared under CC BY-SA.
- **GitHub Actions** can render without a local setup: Actions → "Render campaign video",
  "Render paper Shorts" or "Render Shorts" → Run workflow; the MP4s are attached to the run.

Helper scripts used while making these (site research, GitHub data, voice tuning, contact sheets)
are in `tools/`; [docs/TOOLS.md](docs/TOOLS.md) lists every tool and script.

To make a new series from a different document, copy one of the `script.json` files (same shape),
replace the text, and run its `build.mjs`.

## Option B: rebuild from scratch with a coding agent

Each prompt below is a full brief for Claude Code, Codex, Cursor or a similar agent. They carry the
decisions and fixes from this repository, so the agent does not repeat the same mistakes. Replace
the bracketed parts.

| Prompt | Input | Makes | Built here as |
|---|---|---|---|
| [B1](#b1-document--shorts-series) | A long document (PDF) | A series of narrated Shorts with maps | `shorts-roots-of-capitalism/` |
| [B2](#b2-research-paper--explainer-short) | One research paper (PDF) per episode | An explainer Short with redrawn diagrams | `shorts-papers/` |
| [B3](#b3-campaign-web-page--campaign-video) | A campaign web page + its images | A one-minute campaign video | `campaign-gsr864e/` |
| [B4](#b4-starter-repo-github-workflows-for-video) | An empty repository | HyperFrames + Remotion projects and render workflows | `release-card/`, `remotion/`, `.github/workflows/` |
| [B5](#b5-campaign-video-with-a-telugu-voice-over) | The campaign page + images + a reviewed Telugu script | The campaign video in Telugu | Not built yet; its Telugu voice now exists (`lib/telugu_tts.py`) |
| [B6](#b6-data-brief--data-explainer-video) | A short statistical brief (PDF), e.g. the World Bank's India Poverty & Equity Brief | A one-minute data-explainer video | `explainer-india-poverty/` |
| [B7](#b7-interactive-site--walkthrough-short) | An interactive website (and the book it is based on) | A walkthrough Short with real screen recordings | `explainer-masala-lab/`, `explainer-early-indians/`, `explainer-telugudanam/` |
| [B8](#b8-site-or-book--content-explainer) | An interactive site or book companion | An explainer of its findings and evidence (not a tour) | `explainer-telugu-findings/`, `explainer-food-politics/` |
| [B9](#b9-lecture-brief--landscape-lecture-explainer) | A lecture outline (e.g. pulmonology core physiology) | A landscape explainer to project in class | `explainer-pulmonology/` |
| [B10](#b10-donation-campaign-with-sensitive-photos) | Event photos, a proposal or report, a logo | A donation appeal, plus a seasonal (Thanksgiving) version | `campaign-medical-camps/` |
| [B11](#b11-year-in-review-silent-reel) | This repository, or a GitHub account | A silent, beat-cut year-in-review Reel | `roundup-2026/`, `github-2026/` |
| [B12](#b12-print-brochure-and-instagram-story) | Workshop details, a logo, or a release note | A 2-page A4 brochure, or a 1080×1920 story image | `print/` |

### B1. Document → Shorts series

Attach your source PDF (or paste its text), then give the agent this prompt.

```text
Turn the attached document into a series of YouTube Shorts, rendered by code and by GitHub
Actions. Use HyperFrames (npm "hyperframes", HTML → MP4). Work in a git repository and commit
as you go.

SOURCE AND ACCURACY
- Read the whole document first. Note its license; if it is NonCommercial (e.g. CC BY-NC),
  tell me the videos must not be monetized and put an attribution end card on every video:
  title, author, publisher, license name and URL, "text condensed and narrated for video".
- Every number, date, name and claim on screen or in narration must come from the document,
  word for word in meaning. Do not add outside facts. Where a punchy hook would overstate the
  source, soften it to match.
- Do not use the document's artwork or logos unless its license clearly covers them.

SERIES STRUCTURE
- [6] parts, each under 60 seconds, 1080×1920, one idea per part.
- Each part: a hook (on screen from frame 0, because frame 0 is the Shorts thumbnail), five
  beats, then the attribution end card (at least 6 s).
- Each beat has: a big headline (a number or 1–3 words), a short label, one spoken sentence
  ("say"), and a map scene.
- Keep all content in a data file (script.json). A build script (build.mjs) generates one
  HyperFrames composition per part from it. Generated files go in a gitignored build/ folder.

VOICEOVER
- Use `npx hyperframes tts` (local Kokoro model, voice [bm_george], free). It needs
  `pip install kokoro-onnx soundfile`; point HYPERFRAMES_PYTHON at that Python.
- Generate one clip per segment (hook, each beat, outro), cache clips by a hash of the text,
  and lay them on a timeline with ~0.45 s gaps. Each beat lasts exactly as long as its
  narration, so editing the text re-times the video.
- Kokoro reads "1226" as "one thousand two hundred…". Support markup like
  {1226|twelve twenty-six}: captions show the first form, the voice speaks the second.

CAPTIONS
- Word-by-word captions, one line at a time (max 4 words / 24 characters, break after
  punctuation), with the spoken word highlighted.
- Timing: if `hyperframes transcribe` works (it downloads Whisper models from huggingface.co),
  use its word timestamps. Otherwise detect pauses in each clip with ffmpeg silencedetect, pin
  each clause (text between punctuation) to the matching pause, and spread words inside a
  clause by syllable count (count digits as ~2 syllables each). Verify against the detected
  pauses.

MAPS
- Every beat gets a map: Natural Earth via the npm package world-atlas (countries-50m so small
  islands appear), drawn with d3-geo + d3-geo-projection in the Mollweide projection (not
  Mercator), pre-rendered to SVG at build time.
- A map scene = view box [west, south, east, north] + named pins + routes between pins. Keep a
  gazetteer of place coordinates in the build script. Routes are great-circle lines that draw
  on (animated stroke-dashoffset); pins pop in; maps crossfade between beats with a slow zoom.
- Place pin labels at the first free corner around the pin so close places never overlap.

DESIGN
- Two selectable styles in one stylesheet, chosen by <html data-style>:
  "glass" (frosted translucent cards with backdrop-filter blur over the map, teal + gold) and
  "brutal" (neo-brutalism: flat colours, thick black borders, hard offset shadows).
  Default to glass for serious subjects.
- Respect Shorts safe zones: header below ~190 px, cards bottom-anchored (so a two-line
  headline grows upward, never into the captions), captions around y≈1400, nothing important
  below ~1550 px or in the right-hand button column.
- Serif display face for headlines, sans for text. Install fonts (@fontsource) and GSAP from
  npm and copy them into the project at install time. Do not load them from a CDN: headless
  rendering may not reach it.

MUSIC
- Compose an original ambient bed in Python/numpy (no licensing issues): slow minor-key pad,
  low drone, sparse bells, synthetic reverb, seeded per part.
- Duck it under the voice with ffmpeg sidechaincompress keyed on the narration (about 16 dB
  under speech, rising in pauses and over the end card), then normalise the final mix to
  -14 LUFS with a single gain plus a limiter at about -1 dBFS.

QUALITY CHECKS (do these yourself before showing me anything)
- Run `npx hyperframes lint` and `npx hyperframes check` on each built part; fix errors.
- Render, then extract frames across each video and look at them: overlapping labels,
  captions colliding with cards, text cut off, empty first frame.
- Measure loudness (ffmpeg ebur128) and confirm voice/music balance in a speech and a pause.

GITHUB ACTIONS
- Workflow "Render Shorts": on push to the Shorts folder and on workflow_dispatch (inputs:
  style, part). Steps: checkout, Node 22, apt install ffmpeg, npm ci,
  `npx hyperframes browser ensure`, Python + kokoro-onnx venv, cache ~/.cache/hyperframes/tts,
  build, lint + render each part, upload the MP4s as an artifact.

Known HyperFrames quirk (v0.8.x): `render --variables-file` fails with "io.readFile is not a
function"; pass JSON inline with --variables "$(cat file.json)" instead.

Finish by sending me the rendered MP4s and a short summary of what to check before posting.
```

### B2. Research paper → explainer Short

Start a series once (first episode), then reuse the same prompt per episode with the next paper.
Attach the paper's PDF; arXiv and publisher sites may be blocked for the agent.

```text
Make Episode [N] of a YouTube Shorts series called "[Papers, explained]": one Short per landmark
paper, in order. This episode: [paper title], attached as a PDF. Use HyperFrames (npm
"hyperframes", HTML → MP4) and keep all content in script.json with a build.mjs that generates the
composition. Commit as you go.

ACCURACY
- Read the whole paper first. Every number, name and claim on screen or in the narration must come
  from it; note the section, table or figure each one comes from. Do not use outside knowledge
  (for example the "too dangerous to release" story for GPT-2 is from a blog post, not the paper).
- Where the paper does not say something (which colour is which attention head, the actual
  attention weights), do not invent it: label invented values "illustration, not from the paper".
- Check the licence. Show the paper's own figures only if it is CC BY (ACL Anthology, JMLR);
  otherwise redraw every diagram in your own style.
- Name things as the paper does (GPT-1's paper never says "GPT"; say "later known as").
- Bar charts that do not start at 0 must say so on screen.

LANGUAGE: ASD-STE100 Simplified Technical English for the narration and captions
- Max 20 words per sentence, one topic per sentence, active voice, simple present or past tense.
- No -ing forms (except technical names), "each/all" instead of "every".
- Keep technical names exactly as the paper writes them (Transformer, attention, BLEU).
- Tell me the script was checked against the main rules, not certified with an STE dictionary.

STRUCTURE (≤ 60 s, 1080×1920)
- Hook on screen from frame 0 (it is the thumbnail), then 5 beats, then an end card with the full
  citation, "all diagrams redrawn" and a one-line teaser for the next episode.
- Each beat: a big headline (number or 1–3 words), a short label, one spoken sentence, a diagram.
- Series continuity: reuse one example sentence across episodes (we used the paper's own Figure 4
  sentence, "The Law will never be perfect…"), the same colours, and callbacks to earlier episodes.

LOOK: neo-brutalism
- Cream graph-paper background, flat yellow/red/blue blocks, 5–6 px black outlines, hard offset
  shadows, serif display headings, sans text, captions in a white box with the spoken word in yellow.
- Fonts and GSAP installed from npm and copied into the project (no CDN).
- Shorts safe zones: header below ~190 px, cards anchored to a bottom line so a two-line headline
  grows up, captions near y≈1400, nothing important below ~1550 px.

VOICE, CAPTIONS, MUSIC
- Kokoro via `npx hyperframes tts` (pip install kokoro-onnx soundfile; HYPERFRAMES_PYTHON).
  Write years as {2017|twenty seventeen}: captions show the first form, the voice says the second.
  Check how Kokoro reads acronyms (BLEU, GPU, GPT-2) with its phonemizer before writing the script.
- Captions one line (≤ 4 words / 24 characters), timed to pauses detected in each clip; keep
  boundaries in order (a caption must never get a negative duration) and keep lone words like
  "Then," with the next group.
- An original music bed ducked under the voice; final mix at -14 LUFS.

QUALITY
- Lint and check every build, render, then look at frames from every scene: overlapping labels,
  text under the card, animations that finish after their scene ends, tiny text.
- Write a post kit: caption under 100 characters, description in the same STE style with the
  citation and arXiv link, a pinned comment that asks a question, and tags.
```

### B3. Campaign web page → campaign video

Give the agent the page's HTML (or URL) and a zip of its images.

```text
Make a one-minute vertical campaign video (1080×1920, ≤ 60 s) from the attached campaign page
[HTML] and its images [zip], to post on YouTube Shorts, Instagram Reels and X before the deadline
[date]. Use HyperFrames, with all text in script.json and a build.mjs.

ACCURACY
- Use only claims the page makes, with its clause or rule numbers. Quote only words the page
  quotes; never invent surrounding wording of a law or document.
- Keep the page's own terms (e.g. "rodents and lagomorphs") and its honest caveats (e.g. "some
  parts of the draft are better").
- Do not claim people "signed" or "endorse" anything unless the page says so. If it lists them as
  "speaking out", say that.

IMAGES AND RIGHTS
- Use the page's CC-licensed photos and credit every one (author, licence) on the end card and in
  the description. CC BY-SA photos make the video CC BY-SA too; say so in the description.
- Stills of creators come from their own posts: label them as theirs ("their views are their
  own"), tag them when posting, and remove any that object.
- Photos are small: put a blurred, darkened copy full-screen behind each scene and the sharp
  photo as a framed card, rather than stretching it.

SCENES
- Hook from frame 0, one scene per key problem with its clause number (a grid of affected
  animals, the struck-out clause, a table with the missing row in red), a scene for the people
  speaking out, the full list of asks, then a call to action with the deadline, email and site,
  over a collage of the photos.
- Make sure full-screen layers of the last scene sit behind the captions, and stamps do not cover
  titles.

VOICE: [Indian English] female
- Kokoro hf_alpha with hyperframes/lib/indian_tts.py from this repo: en-us phonemes, the British
  short o where American has ɑː ("ob-ject", not "aab-ject"), the spelled r kept, then retroflex
  t/d, tapped r, v/w → ʋ, dental th, pure vowels. Send me a short sample of each candidate voice
  before rendering, and fix any word I say is wrong.
- Better but needs setup: Google Cloud TTS en-IN voices (API key) or AI4Bharat Indic Parler-TTS
  (needs huggingface.co).
- Original music bed, ducked; -14 LUFS.

Finish with the MP4 and a post kit: caption under 100 characters, description with all photo
credits and the licence, and a pinned comment with the action and deadline.
```

### B4. Starter repo: GitHub workflows for video

```text
Set up this empty repository for rendering videos from code with GitHub Actions, using both
HyperFrames (HTML → MP4) and Remotion (React → MP4), side by side in hyperframes/ and remotion/.

1. hyperframes/release-card: an 8 s 1920×1080 release card whose text and accent colour are
   data-composition-variables. Install GSAP and fonts from npm and copy them in at install time.
2. remotion/: a TitleCard composition with Zod-typed props. Pin every Remotion package to the same
   version and zod to the version Remotion asks for.
3. Workflows:
   - render-remotion.yml: workflow_dispatch form inputs → props JSON → MP4 artifact.
   - release-video.yml: on a published release, turn its tag, name and first three bullet points
     into variables, render the release card, attach the MP4 to the release.
   - video-lint.yml: on pull requests, hyperframes lint + check and Remotion type check, with key
     frames uploaded for review.
   - A shared composite action that installs Node 22, FFmpeg, npm packages and the render browser.
4. Render each one locally and look at a frame before pushing.

Known quirks: `hyperframes render --variables-file` (v0.8.x) fails with "io.readFile is not a
function", so pass --variables "$(cat file.json)"; Remotion downloads its own Chrome on first render.
```

### B5. Campaign video with a Telugu voice-over

The B3 campaign video in Telugu. Attach the campaign page HTML (the Telugu version,
`protectouranimals.in/te/`, if you have it), the assets zip and the English video as a reference.

**Before you use it, have a native Telugu speaker review the script below.** It is a machine
translation of the English narration, not yet checked against the site's reviewed Telugu page.
Confirm in particular "feral" (అడవిపాలైన జంతువులు) and "competent authority" (సమర్థ అధికారి), and
use the site's own terms where they differ.

Kokoro has no Telugu voice. This repo now has one: `hyperframes/lib/telugu_tts.py` (Piper
`te_IN` voices, CC-BY-4.0), which `lib/shorts.mjs` uses for Telugu-script lines; it only needs
huggingface.co once to download the voice. Option 0 in the prompt uses it. For the other options,
allow Hugging Face (`huggingface.co`, `cdn-lfs.huggingface.co`, `cas-bridge.xethub.hf.co`) for
AI4Bharat Indic Parler-TTS, or add an API key for Google Cloud TTS (te-IN) or Sarvam AI.

```text
Make a one-minute vertical campaign video (1080×1920, ≤ 60 s) with a TELUGU voice-over and
Telugu captions, from the attached campaign page [HTML, Telugu version /te/ if attached] and its
images [zip]. It is for Telugu-speaking viewers on YouTube Shorts, Instagram Reels and WhatsApp,
and must be posted before the deadline: objections close [5 November 2026]. Use HyperFrames (npm
"hyperframes", HTML → MP4), with all text in script.json and a build.mjs. Reuse the English
version in this repo (hyperframes/campaign-gsr864e) as the design and structure reference.

LANGUAGE
- Use the Telugu script below exactly (narration and on-screen headlines). It has been reviewed
  by a native speaker; do not rewrite it. If a line does not fit the 60 s limit, tell me which
  one and suggest a shorter version for me to approve.
- Keep G.S.R. 864(E), the rule numbers, CCSEA, cpcsea-mef@gov.in and protectouranimals.in in
  English/Latin script. Show digits on screen; the voice says numbers and dates in Telugu.

NARRATION (one line per scene)
Hook:  భారతదేశపు ముసాయిదా ప్రయోగశాల నిబంధనలు మన జంతువులను ప్రమాదంలోకి నెడుతున్నాయి.
1:     G.S.R. 864(E) ముసాయిదా నిబంధనలు, 1998 నుంచి అమల్లో ఉన్న రక్షణలను వెనక్కి తీసుకుంటాయి.
2:     వీధి జంతువులు, అడవిపాలైన జంతువులు, చివరికి రక్షిత వన్యప్రాణులను కూడా ప్రయోగాల కోసం
       తీసుకోవచ్చు. దానికి నిర్వచనమే లేని ఒక "సమర్థ అధికారి" మాట చాలు.
3:     రూల్ 21(2), పశువులు, చేపలు, పక్షులను బహిరంగ మార్కెట్‌లో కొనడానికి మళ్లీ దారి తెరుస్తుంది.
4:     చుంచెలుకలు, ఎలుకలు, కుందేళ్లపై చేసే తీవ్రమైన ప్రయోగాలకు ఆమోదం ఇచ్చేది ఎవరో నిబంధనల్లో లేదు.
5:     1998 నిబంధనల్లో ఉన్న మత్తుమందు (అనస్థీషియా) ఇవ్వాల్సిన బాధ్యతను ముసాయిదా తొలగిస్తుంది.
       జంతువుల బాధను తగ్గించాల్సిన అవసరమే ఉండదు.
6:     దేశవ్యాప్తంగా నటులు, క్రియేటర్లు ఆరు భాషల్లో గళం విప్పుతున్నారు.
7:     ముసాయిదాలో కొన్ని మంచి అంశాలు ఉన్నాయి. కానీ నష్టాలు చాలా పెద్దవి. పదహారు సవరణలు చేయాలి,
       లేదా ముసాయిదాను పూర్తిగా తిరగ రాయాలి అని మేము కోరుతున్నాం.
End:   నవంబర్ 5 లోపు మీ అభ్యంతరం పంపండి. cpcsea-mef@gov.in కు ఈమెయిల్ చేయండి, లేదా
       protectouranimals.in ఉపయోగించండి.

ON-SCREEN HEADLINES
1998 నుంచి · వీధి, వన్య జంతువులు · బహిరంగ మార్కెట్ · ఆమోదించేవారు లేరు · నొప్పి ·
35 గళాలు · 16 సవరణలు · End card: 5 నవంబర్ 2026 లోపు అభ్యంతరం పంపండి

ACCURACY
- Use only claims the page makes, with its clause numbers. Quote only words the page quotes.
- Keep the page's honest caveat ("some parts of the draft are better").
- The people shown are "speaking out", not "signatories": the page lists no signatories.
- Scenes: hook (on screen from frame 0) → since 1998 (gazette page + DRAFT stamp) → strays and
  wild animals, Rules 5(1)–(3) (photo grid) → open market, Rule 21(2) (struck quote) → no approver,
  Rule 11 (table with the missing row in red) → anaesthesia duty dropped (struck rule) → people
  speaking out (creator tiles, "35 videos · 6 languages") → sixteen asks → call to action over a
  collage of the animal photos.

TELUGU VOICE (Kokoro has no Telugu voice; pick one of these)
0. This repo's hyperframes/lib/telugu_tts.py: Piper te_IN "padmavathi" (female) or "venkatesh"
   (male), CC-BY-4.0, trained on AI4Bharat IndicVoices-R; credit it in the description. Telugu
   lines in script.json are routed to it automatically, and captions count aksharas.
1. AI4Bharat Indic Parler-TTS (free, Apache-2.0, has Telugu speakers): needs huggingface.co,
   cdn-lfs.huggingface.co and cas-bridge.xethub.hf.co allowed in network settings. Use a female
   speaker, with a description like "speaks clearly and warmly in Telugu at a moderate pace,
   close-sounding, very clear audio". Fix the seed so each line is reproducible.
2. Google Cloud Text-to-Speech, te-IN voices: needs an API key as a secret.
3. Sarvam AI Bulbul (Indian, supports Telugu): needs an API key and api.sarvam.ai allowed.
Generate one clip per scene and cache them. Send me a 15-second sample of the chosen voice
before rendering the full video, and fix any word I say is wrong.

CAPTIONS IN TELUGU
- Install a Telugu font from npm (e.g. @fontsource/noto-sans-telugu) and copy it into the project.
  Do not rely on system fonts or a CDN. Check that conjunct letters (ఒత్తులు) render correctly
  in a snapshot.
- Telugu words are longer than English words: one caption line holds 2–3 words, max ~18 characters.
- Time the captions to the pauses detected in each clip. Weight words inside a clause by the
  number of aksharas (syllables), not by Latin vowel counts. Keep boundaries in order: a caption
  must never get a negative duration.

PHOTOS AND RIGHTS
- Use the page's CC-licensed animal photos; credit every one on the end card and in the
  description. CC BY-SA photos make the video CC BY-SA; say so.
- Creator stills are from their own posts: "their views are their own". Prefer Telugu creators
  in the tiles where the page has them (e.g. Pru Channel Telugu).
- Small photos: blurred, darkened copy full-screen behind each scene, the sharp photo as a framed
  card. Keep full-screen layers behind the captions, and stamps off titles.

AUDIO AND CHECKS
- Original music bed ducked under the voice; final mix at -14 LUFS.
- Lint and check the build. Render, then look at frames from every scene: Telugu text fits its
  boxes, no overlaps, animations finish inside their scenes, total ≤ 60 s.

Finish with the MP4 and a Telugu post kit: caption under 100 characters, a Telugu description
with all photo credits (credits may stay in English) and the licence, a pinned comment with the
action and deadline, and hashtags (#GSR864E #ProtectOurAnimals plus Telugu ones).
```

The English source of each line, for the reviewer:

| # | English (current video) | Telugu |
|---|---|---|
| Hook | India's draft lab rules put our animals in danger. | భారతదేశపు ముసాయిదా ప్రయోగశాల నిబంధనలు మన జంతువులను ప్రమాదంలోకి నెడుతున్నాయి. |
| 1 | Draft rules G.S.R. 864(E) would roll back protections in force since 1998. | G.S.R. 864(E) ముసాయిదా నిబంధనలు, 1998 నుంచి అమల్లో ఉన్న రక్షణలను వెనక్కి తీసుకుంటాయి. |
| 2 | Stray, feral and even protected wild animals could be taken for experiments, on the word of an undefined competent authority. | వీధి జంతువులు, అడవిపాలైన జంతువులు, చివరికి రక్షిత వన్యప్రాణులను కూడా ప్రయోగాల కోసం తీసుకోవచ్చు. దానికి నిర్వచనమే లేని ఒక "సమర్థ అధికారి" మాట చాలు. |
| 3 | Rule 21(2) reopens open-market buying of livestock, fish and birds. | రూల్ 21(2), పశువులు, చేపలు, పక్షులను బహిరంగ మార్కెట్‌లో కొనడానికి మళ్లీ దారి తెరుస్తుంది. |
| 4 | Severe experiments on mice, rats and rabbits have no stated approver. | చుంచెలుకలు, ఎలుకలు, కుందేళ్లపై చేసే తీవ్రమైన ప్రయోగాలకు ఆమోదం ఇచ్చేది ఎవరో నిబంధనల్లో లేదు. |
| 5 | The draft drops the 1998 duty to give anaesthesia. Suffering need not be eased. | 1998 నిబంధనల్లో ఉన్న మత్తుమందు (అనస్థీషియా) ఇవ్వాల్సిన బాధ్యతను ముసాయిదా తొలగిస్తుంది. జంతువుల బాధను తగ్గించాల్సిన అవసరమే ఉండదు. |
| 6 | Actors and creators across India are speaking out, in six languages. | దేశవ్యాప్తంగా నటులు, క్రియేటర్లు ఆరు భాషల్లో గళం విప్పుతున్నారు. |
| 7 | Some parts are better, but the losses are major. We ask for sixteen fixes, or a full redraft. | ముసాయిదాలో కొన్ని మంచి అంశాలు ఉన్నాయి. కానీ నష్టాలు చాలా పెద్దవి. పదహారు సవరణలు చేయాలి, లేదా ముసాయిదాను పూర్తిగా తిరగ రాయాలి అని మేము కోరుతున్నాం. |
| End | Object before 5 November. Email cpcsea-mef@gov.in, or use protectouranimals.in. | నవంబర్ 5 లోపు మీ అభ్యంతరం పంపండి. cpcsea-mef@gov.in కు ఈమెయిల్ చేయండి, లేదా protectouranimals.in ఉపయోగించండి. |

Telugu narration usually runs longer than English; lines 2 and 7 are the first to shorten if the
video goes over 60 s.

### B6. Data brief → data-explainer video

Example: the World Bank's "Poverty & Equity Brief: India, October 2026" (2 pages). Attach the PDF.
The same structure works for other statistical briefs: replace the SCRIPT section with that
brief's numbers and keep the ACCURACY rules.

```text
Make a one-minute vertical data-explainer video (1080×1920, ≤ 60 s) from the attached World Bank
"Poverty & Equity Brief: India, October 2026" (2-page PDF). Audience: Indian viewers on YouTube
Shorts and Instagram Reels. Use HyperFrames (npm "hyperframes", HTML → MP4), with all text in
script.json and a build.mjs. Reuse the shared voice/caption/music library in hyperframes/lib of
this repo, and the campaign video (hyperframes/campaign-gsr864e) as the reference for layout,
captions and the Indian English voice.

ACCURACY (this is the most important part)
- Use only numbers and claims from the brief. Next to each one, note where it comes from
  (summary text, headline boxes, "Poverty at Different Lines" table, "Poverty by Group" table,
  "Multidimensional Poverty Components" table, or the methodology note).
- Always say which poverty line a number uses: $3.00/day (extreme poverty) or $4.20/day (the
  lower-middle-income line), both in 2021 PPP dollars. Never show a poverty rate without its line.
- "496 million lifted out of poverty" is an estimate: say "an estimated".
- 2026 → 2028 figures (14.2% → 12.1%) are projections the brief calls indicative: label them
  "projected" on screen and in the narration.
- Include the brief's own caveats in the video, not only in the description: part of the large
  gain between 2022–23 and 2023–24 likely reflects better measurement, and the surveys likely
  understate inequality (so the Gini of 23.0 is probably too low).
- The $8.30/day rate is "N/A" in the headline box but 80.0% in the table: do not use it, and
  tell me about the inconsistency.
- Use the brief's wording for causes ("mainly driven by strong consumption growth, rising
  employment, especially among women, and expanded social transfers, including food subsidies").
  Do not add political credit or blame, government scheme names, or outside numbers.
- Do not use the World Bank logo or make the video look like an official World Bank product.
  Credit it as the source. Check the brief's licence (World Bank briefs are usually CC BY): if
  it is CC BY, add "Source: World Bank, Poverty & Equity Brief: India, October 2026 (CC BY …)".
  Otherwise use the numbers with attribution and redraw all charts.

SCRIPT (plain spoken English, short sentences, one number per sentence; send it to me for
approval before you make any audio)
- Hook (on screen from frame 0): between 2011 and 2023, poverty at $4.20/day fell from 57.7%
  to 16.1%.
- An estimated 496 million people moved above that line.
- Extreme poverty ($3.00/day) fell from 27.1% to 2.6%. Non-monetary poverty also fell (OPHI MPI
  53.8% in 2005–06 → 16.4% in 2019–21; World Bank MPI 15.5% in 2022–23).
- Why: consumption growth, more jobs (about 134 million more employed, 2017–2023, nearly twice
  the growth of the working-age population, much of it rural women), and social transfers
  including food subsidies.
- Who is still poor (all at $4.20/day, 2023): rural 19.3% vs urban 8.6%; children 0–14 21.8%;
  adults with no education 21.3% vs tertiary 7.4%; and a belt of states from Uttar Pradesh to
  West Bengal holds about 57% of India's poor.
- What is still hard: the top 10% of workers earn about 13 times the bottom 10% (median
  earnings, 2023); youth unemployment rose from 14.6% to 15.9% (Q1 FY2026 → Q1 FY2027),
  particularly among rural young women; real earnings broadly unchanged.
- Outlook: projected 14.2% (2026) → 12.1% (2028), with the measurement caveat.
- End card: full source line, survey years (2011–12 CES, 2022–23 and 2023–24 HCES; PLFS for
  jobs), "2021 PPP", and that the numbers are the World Bank's estimates.

VISUALS: clean data-journalism look
- Each scene shows its number as a chart redrawn from the brief's values: a line from 57.7 to
  16.1 (2011 → 2023), a 496M counter, paired bars (rural/urban, education levels, age groups),
  a 13× earnings gap, the projection as a dashed line. Label every axis and unit; bars start at 0
  unless the scene says otherwise.
- The UP–West Bengal belt: either an India states map (use an openly licensed boundary file
  that follows the Survey of India's official depiction of India's borders, which is required
  for maps of India published here), or, if you cannot get one, a simple list/strip of the
  belt's states with no map. Do not use a world map that shows disputed borders differently.
- Calm palette (no campaign red), large readable numbers, safe zones as in the campaign video,
  captions near y≈1400, fonts and GSAP from npm (no CDN).

VOICE, CAPTIONS, MUSIC
- Indian English female voice: Kokoro hf_alpha with accent "indian" (hyperframes/lib/
  indian_tts.py). Write numbers for the voice where needed, e.g. {57.7%|fifty-seven point seven
  percent}, {$4.20|four dollars twenty}, {2011|twenty eleven}; check how Kokoro reads "PPP",
  "MPI", "Gini" and "FY2026" and spell them out if needed. Send me a 15-second sample first.
- Captions one line, timed to detected pauses; calm original music bed, ducked; -14 LUFS.

CHECKS AND OUTPUT
- Lint and check, render, then look at frames from every scene: every number matches the brief,
  units and poverty lines are visible, nothing overlaps, total ≤ 60 s.
- Give me a table of every number in the video with its source location in the brief.
- Post kit: caption under 100 characters, a description with the source line, licence and the
  caveats, a pinned comment, and hashtags.
```

Why some rules are there:

- **Poverty lines.** The brief uses $3.00/day and $4.20/day; mixing their percentages is the most
  likely error, so every rate must name its line.
- **Caveats on screen.** The brief says part of the 2022–24 gain is better measurement and that
  inequality is probably understated; leaving that out would overstate the story.
- **A conflict in the brief.** The $8.30/day rate is "N/A" in the headline box but 80.0% in the table.
- **Maps of India** published in India must show the official boundaries; most open world maps do
  not, so the prompt asks for a compliant map or no map.
- **Licence.** The PDF does not state one; World Bank briefs are usually CC BY, but the agent must check.

### B7. Interactive site → walkthrough Short

For a site people should try themselves. Give the agent the site URL (or a local copy if the
agent cannot reach it) and, if the site is based on a book, the book's title and cover.

```text
Make a walkthrough Short (1080×1920, 60–90 s) of [site URL], a [one-line description]. Show the
site's real tools being used, so viewers want to open it. Use HyperFrames with script.json and a
build.mjs, and record the site with a Playwright script, record.cjs.

RECORDING
- One clip per beat. Viewport 540×700 CSS px recorded at 2x with Chrome's CDP screencast
  (Page.startScreencast), because Playwright's own video recorder is 1x and blurry.
- Draw a visible cursor dot that moves to each control before clicking; ease the moves.
- Scroll instantly between sections (smooth scrolling records as a blur), then pause.
- A pre() hook per clip that sets the state first (open a tab, pick an example) so clips
  start on something meaningful. Re-record a clip without re-recording all.
- Frame the recording in the site's own look (its fonts and colours), not a generic phone frame.

STORY
- Hook from frame 0. If the site is based on a book, open on the book (title, author, cover) and
  credit it. Then one tool per beat: what you do, what it shows. End with the URL and "try it".
- Narration describes what the viewer sees at that moment; captions timed to the voice.
- [Indian English voice: Kokoro hf_alpha with "accent": "indian" | US/UK English voice].

CHECKS: lint, check, look at frames from every beat (cursor visible, text readable at phone
size, nothing cut off). Post kit with the site URL and the book credit.
```

### B8. Site or book → content explainer

When the video should explain what a site or book *finds*, not how to use the site.

```text
Make an explainer video of the content of [site URL / book], not a tour of the website. For each
[module / chapter], pick the [two or three] most important findings and explain each as an
animated diagram in the site's own visual style. Use HyperFrames, script.json and build.mjs.

SOURCE
- First save the full text of every module or chapter (a Playwright script that opens each one
  and writes its text to chapters.json). Every claim in the video must come from that text; keep
  a sources table in POST.md with the module and chapter of each claim.
- Label the kind of evidence when the source mixes them (study, survey, official data, argument,
  personal account), and keep the source's own caveats.
- Do not show the site's UI, buttons or menus; redraw ideas as diagrams (maps, timelines,
  comparisons, flows).

VOICE: [Indian English (Kokoro hf_alpha, accent indian) | Telugu]
- For Telugu narration, write the script natively in Telugu (Telugu word order and grammar), not
  as a translation of English sentences, and have a native speaker review it. Use
  hyperframes/lib/telugu_tts.py (Piper te_IN); a Telugu font from npm; captions sized by aksharas.
- Mixed scripts are allowed: English lines go to Kokoro, Telugu lines to Piper.

CHECKS: every finding on screen matches chapters.json; frames from every scene; post kit with
sources.
```

### B9. Lecture brief → landscape lecture explainer

```text
Make a landscape (1920×1080) explainer to project in a [faculty / student] lecture on [topic],
from the attached outline: [paste the outline, e.g. "1. Core respiratory physiology: ventilation,
perfusion, diffusion, V/Q"]. Use HyperFrames, script.json and build.mjs.

- One beat per concept: a big label, one or two sentences of narration, and a schematic diagram
  drawn for the video (no copied textbook figures).
- Any value the outline does not give (normal volumes, pressures, ratios) may be added only as a
  standard teaching value, and every one must be listed in NOTES.md with "check against the
  course text before use".
- Equations on screen in proper notation (V̇/Q̇, Fick's law) and spoken in words.
- Calm voice ([British English bm_george]), music very low (about -18 dB) for a lecture room,
  large text readable from the back of the room.
- Make it easy to extend: adding a beat to script.json adds a scene.
```

### B10. Donation campaign with sensitive photos

```text
Make a [55 s] vertical donation appeal for [organisation]'s [free medical camps], from the
attached photos, [proposal/report PDF] and logo. Then make a second version for [Thanksgiving
month], when people and companies give: an appeal to donate, not a thank-you note.

- Photos show patients: keep them out of git (.gitignore the photo folder), and say in POST.md
  that consent must be checked before posting.
- Use only figures from the report; if I ask to drop a figure, drop it from every scene and the
  description.
- Put the logo where a campaign needs it (opening and end card), on a background it reads on.
- Seasonal version: more photo motion styles (polaroid drop, mosaic, split, slow pan, wipe), a
  warmer, more appealing music style, a clear ask (who to give to, how, the donation URL) on the
  end card, and wording for both individuals and companies (CSR).
- Indian English voice; music loud enough to carry the mood but ducked under the voice.
```

### B11. Year-in-review silent Reel

```text
Make a silent Instagram Reel (1080×1920, about 70 s, no voice, no music: I add a track in
Instagram) reviewing [everything made in this repo in 2026 | my GitHub activity in 2026].

- Cut every scene on a steady pulse (84 BPM, 0.714 s per beat) so a track lines up.
- First frame is the cover: title and kicker already in place, no entrance animation.
- Repo roundup: one real frame per project, made by rebuilding each project and snapshotting it
  (stills.sh), not mockups. Brochures as page images, sensitive projects as text cards.
- GitHub review: list repos by first-commit date (anonymous blobless clones if the API is
  blocked), screenshot live GitHub Pages sites at phone size, take contribution stats from
  git-wrapped.com's JSON API (its slides animate from 0, so do not screenshot them), and list
  upstream merge requests from the GitLab public API. Count bot commits separately and say so.
  Ask me for links to issues or PRs on other people's repos if they cannot be searched.
- Safe zones: nothing important in the top or bottom 250 px. Check every scene with a contact
  sheet (tools/qa/contact-sheet.sh) for overflow before rendering.
- Post kit: caption and hashtags in POST.md.
```

The data steps are scripted in `tools/github/` (see its README).

### B12. Print: brochure and Instagram story

```text
Make a [two-page A4 brochure] for [workshop name], with the [Swecha] logo, as HTML printed to PDF
with Playwright/Chromium (build.cjs, also writing a PNG of each page for checking). Use @page A4,
printBackground, fonts copied from npm into the folder. Sections: what it is, who it is for, what
you build, schedule and agenda [assuming installs are done before], requirements, contact.
No registration box. Then make an edition for [first-year undergraduates] in simpler language.
```

For a story image (like `print/gitlab-19-6-story`), ask for a 1080×1920 HTML page screenshotted to
PNG, with the top and bottom 250 px left clear for Instagram's own UI, and only official logos.

## Tips

- One part first: ask the agent to build and render one Short (Part 1, Episode 1), review it, then do the rest.
- Upload source files (PDFs, image zips) instead of links: many sites are blocked for cloud agents.
- Ask for a voice sample before the full render, and name any mispronounced word.
- Rendering takes about 1.5× the video length per part on a 4-core machine.
- Listen before posting: the music is generated, and levels were checked by measurement.
- Before a full render, look at a contact sheet (`tools/qa/contact-sheet.sh`): most fixes are overflow
  or text that is still animating at the moment you snapshot.
- Say what the video is *for* (explain findings, not tour a site; appeal, not thank-you): it changes
  every scene.
