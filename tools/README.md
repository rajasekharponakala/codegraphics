# tools

Helper scripts used while making the videos and prints: research, data collection, voice tuning
and checks. They are not part of any render; `scripts/render.sh` does not need them.
See [docs/TOOLS.md](../docs/TOOLS.md) for the whole toolchain and an index of every script.

| Folder | For |
| --- | --- |
| `github/` | GitHub and GitLab activity, GitHub Wrapped stats, site screenshots (GitHub Reel) |
| `site-research/` | Reading a website before making a video about it |
| `voice/` | Tuning the Indian English phoneme rules |
| `qa/` | Contact sheets of a built composition before rendering |

Node scripts need `require('playwright')` (installed by `scripts/setup.sh` via HyperFrames);
Python scripts use the repo's `.venv`.
