# tools/site-research

Playwright scripts used to study a website before making a video about it. They read pages;
the screen recordings that end up in videos are made by each project's own `record.cjs`.

| Script | What it does | Used for |
| --- | --- | --- |
| `page-text.cjs <url> <outdir>` | Full-page screenshot, visible text, list of controls, page errors | First look at any site |
| `page-shots.cjs <base> <outdir> name=/path ...` | Viewport and full-page screenshots of several paths | Festivals site (video dropped) |
| `font-check.cjs [url] [fonts...]` | Confirms vendored fonts loaded in a served build | Masala Lab, roundup |
| `telugudanam-halls.cjs <outdir>` | Walks the five halls from the home page | Telugudanam walkthrough |
| `telugudanam-explore.cjs <outdir>` | Landing and Explore views of each module | Telugudanam walkthrough |
| `telugudanam-language.cjs` | Tests the language switch | Telugudanam walkthrough |
| `telugudanam-chapters.cjs <outdir>` | Saves every chapter's text to `chapters.json` | Telugu findings explainer |

Site screenshots for the GitHub Reel are in `../github/site-shots.cjs`.
