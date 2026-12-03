# Tools and scripts

Everything used to make the videos and prints in this repository: software, models, data
sources, and every script, grouped by what it does. Written 3 December 2026, covering the work
from 30 October to 3 December 2026.

## 1. How a video is made

```
script.json ──► build.mjs ──► build/<slug>/index.html ──► hyperframes render ──► renders/<slug>.mp4
 (text, data,     (timeline,      (HTML + CSS + GSAP,         (headless Chrome,
  scene list)      voice, music)   one composition)            frame by frame, ffmpeg)
```

1. **Content** goes in a project's `script.json` (narration, figures, scenes). Facts come from
   the source document or site; sources are listed in each project's `POST.md` or `NOTES.md`.
2. **`build.mjs`** turns it into a HyperFrames composition: scene `<div>`s with
   `data-start`, `data-duration`, `data-track-index`, and one paused GSAP timeline.
   Narrated projects call `lib/shorts.mjs` to synthesise the voice, time captions and mix music.
3. **Checks** before rendering: `npx hyperframes lint`, `npx hyperframes check` (layout,
   overflow, contrast, timing), and snapshots tiled with `tools/qa/contact-sheet.sh`.
4. **Render** with `scripts/render.sh <target>` (MP4 into the project's `renders/`, gitignored).
5. **Post kit**: caption, hashtags and credits in the project's `POST.md`.

## 2. Software

| Tool | Version / licence | Role |
| --- | --- | --- |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | npm, Apache-2.0 | HTML → video: `preview`, `lint`, `check`, `snapshot`, `render`, `tts` |
| [GSAP](https://gsap.com) | `gsap.min.js`, vendored by `hyperframes/vendor.sh` | All animation timelines |
| [Remotion](https://remotion.dev) | npm; company licence above free tier | `remotion/` title card (React → video) |
| Node.js | 22+ | Build scripts, Playwright |
| [Playwright](https://playwright.dev) + Chromium | preinstalled in the cloud session | Screen recordings (`record.cjs`), site research, screenshots, PDF/PNG prints |
| ffmpeg / ffprobe | system | Audio mixing, `silencedetect` for caption timing, loudness (-14 LUFS), contact sheets, image conversion |
| Python 3 + `.venv` | `scripts/setup.sh` | Voice and music scripts |
| [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) | Apache-2.0 | English TTS (Kokoro-82M) |
| espeak-ng (inside kokoro-onnx) | GPL-3.0 | Text → IPA phonemes |
| [piper-tts](https://github.com/rhasspy/piper) | MIT | Telugu TTS |
| soundfile, numpy | BSD | WAV I/O, music synthesis |
| Fontsource fonts | OFL | Inter, Space Grotesk, JetBrains Mono, Playfair Display, Bricolage Grotesque, DM Sans, IBM Plex Mono, Noto Sans Telugu; vendored per project |
| Natural Earth 1:50m | public domain | Maps in Roots of Capitalism Shorts |
| git, curl | system | Repo history, public APIs |
| GitHub Actions | `.github/workflows/` | Renders in CI, lint on PRs |

## 3. Voices and music

| What | Where | Notes |
| --- | --- | --- |
| British/American English voice | Kokoro `bm_george` etc. via `hyperframes tts` | Roots of Capitalism, Papers |
| Indian English voice | `hyperframes/lib/indian_tts.py`, Kokoro `hf_alpha`, `"accent": "indian"` | Phoneme rewrite rules; full write-up in [reports/kokoro-indian-english.md](reports/kokoro-indian-english.md) |
| Telugu voice | `hyperframes/lib/telugu_tts.py`, Piper `te_IN` voices `padmavathi` (female) and `venkatesh` (male), CC-BY-4.0, trained on AI4Bharat IndicVoices-R | `shorts.mjs` sends Telugu-script lines to Piper and counts aksharas for caption timing. Background: [reports/telugu-tts-transfer-learning.md](reports/telugu-tts-transfer-learning.md) |
| Spoken vs shown text | `{shown\|spoken}` markup in `lib/shorts.mjs` | e.g. `{BCE\|B C E}` |
| Music | `hyperframes/lib/music.py` | Original, seeded, no samples. Styles: `ambient` (D minor pad), `warm` (G major, 84 BPM, Thanksgiving appeal). Ducked under the voice with a sidechain compressor |
| Silent Reels | `roundup-2026`, `github-2026` | No voice or music by request; cuts on an 84 BPM pulse (0.714 s) so an Instagram track lines up |

## 4. Data sources and services

| Source | Access | Used for |
| --- | --- | --- |
| Source PDFs and pages (Tricontinental study, arXiv papers, World Bank brief, MIT CSAIL post, Swecha proposal, campaign pages) | Read in session | Shorts and explainers; listed in each `POST.md` |
| Interactive sites (scicook, history, foodpolitcs, telugudanam) | Playwright | Walkthroughs and content explainers |
| GitHub | Anonymous `git clone --filter=blob:none`; GitHub Pages over HTTPS | Repo dates, commit counts, site screenshots (account-wide API was blocked in the session) |
| GitLab public API | `gitlab.com/api/v4` (no token) | 2026 merge requests and created items |
| git-wrapped.com | `/api/github/wrapped?username=&year=` | Contribution calendar, streak, languages, stars |
| Claude Docs | claude.ai artifacts | The two reports, copied into `docs/reports/` |

## 5. Every script, by category

### Build and render (per project)

| Script | What it does |
| --- | --- |
| `scripts/setup.sh` | One-time install: npm deps, `.venv` with kokoro-onnx, soundfile, piper-tts; render browser; Kokoro model |
| `scripts/render.sh <target>` | Builds and renders any video (`campaign`, `poverty`, `weights`, `qwengpu`, `camps`, `roundup`, `github`, `foodpolitics`, `pulmonology`, `telugufindings`, `telugudanam`, `earlyindians`, `volunteer`, `workbench`, `masala`, `papers`, `roots`, `release-card`, `remotion`) |
| `scripts/release-variables.mjs` | GitHub release → release-card variables |
| `hyperframes/vendor.sh` | Copies GSAP and fonts from `node_modules` into each project's `vendor/` |
| `hyperframes/*/build.mjs` | One per project: `script.json` → composition (16 projects) |
| `hyperframes/*/record.cjs` | Screen recordings with a visible cursor, CDP screencast at 2x: `explainer-masala-lab`, `explainer-early-indians`, `explainer-telugudanam` |
| `hyperframes/roundup-2026/stills.sh` | Rebuilds every project and snapshots one frame each for the roundup |
| `print/ai-workbench-brochure/build.cjs [name]` | HTML → A4 PDF (both brochure editions) |
| `print/gitlab-19-6-story/build.cjs` | HTML → 1080×1920 PNG story |
| `remotion/src/*.tsx` | Remotion title card |

### Shared libraries (`hyperframes/lib/`)

| Script | What it does |
| --- | --- |
| `shorts.mjs` | `narrate` (TTS + cache), `captionClips` (pause-pinned word timing), `writeSoundtrack` (music, ducking, loudness), `{shown\|spoken}` parsing, routing to Indian English or Telugu |
| `indian_tts.py` | Kokoro with Indian English phoneme rewriting; `--print-phonemes` to inspect |
| `telugu_tts.py` | Piper Telugu voices, same command line as `indian_tts.py` |
| `music.py` | Original music beds (`ambient`, `warm`) |

### Research, data and checks (`tools/`)

| Script | What it does |
| --- | --- |
| `tools/github/collect-repos.sh` | Clone a repo list; first commit, commits, commits by people, Pages status |
| `tools/github/readme-summary.sh` | README opening lines per repo |
| `tools/github/site-shots.cjs` | Phone-size screenshots of GitHub Pages sites |
| `tools/github/gitlab-activity.sh` | GitLab MRs and created items since a date |
| `tools/github/git-wrapped.sh` | GitHub Wrapped JSON and its slide numbers |
| `tools/site-research/page-text.cjs` | Screenshot, text and controls of any page |
| `tools/site-research/page-shots.cjs` | Screenshots of several paths on a site |
| `tools/site-research/font-check.cjs` | Confirms vendored fonts loaded |
| `tools/site-research/telugudanam-*.cjs` | Halls, Explore views, language switch, chapter text of Telugudanam |
| `tools/voice/phoneme-compare.py` | American vs British vs Indian phonemes for test words |
| `tools/qa/contact-sheet.sh` | Snapshot a build at chosen times and tile the frames |

### CI (`.github/`)

| File | What it does |
| --- | --- |
| `actions/setup-hyperframes/action.yml` | Node 22, ffmpeg, npm deps, render browser |
| `workflows/render-remotion.yml`, `release-video.yml`, `render-shorts.yml`, `render-papers.yml`, `render-campaign.yml` | Renders on demand, on release, or on push |
| `workflows/video-lint.yml` | HyperFrames lint/check and Remotion types on PRs |

## 6. Session tools (Claude Code)

The work was done by prompting Claude Code in a cloud session. Tools it used:

| Tool | For |
| --- | --- |
| Bash, Read, Write, Edit | Writing and running everything above; reading frames and screenshots |
| Playwright (via Bash) | Browsing and recording sites |
| Claude Docs connector | The two reports in `docs/reports/` |
| GitHub tools (`add_repo`, repo-scoped API) | Branch and release checks for this repo |
| AskUserQuestion | Scope and format choices (e.g. silent Reel, which projects to cover) |
| SendUserFile | Sending renders for review |

## 7. Decisions and rules kept along the way

- **Privacy**: medical-camp patient photos are gitignored and need a consent check before posting.
- **Honest numbers**: bot commits are reported separately (260 of 515 in the GitHub repos);
  the GitHub Reel uses GitHub's 162 contributions as its headline.
- **Content over tours**: explainers explain findings and data, not how to click a site.
- **Telugu narration** is written natively in Telugu, not translated word for word from English.
- **Licences**: Roots of Capitalism material is CC BY-NC (no monetising); voices are
  Apache-2.0 (Kokoro) and CC-BY-4.0 (Piper Telugu, credit IndicVoices-R).
- **Reproducible**: fonts and GSAP are vendored, music is seeded, voice output is cached by hash;
  `REPRODUCE.md` explains rebuilding from scratch.
