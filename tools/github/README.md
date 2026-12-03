# tools/github

Data collection for `hyperframes/github-2026` (the GitHub projects Reel). Run in this order:

| Step | Script | Output |
| --- | --- | --- |
| 1 | `collect-repos.sh <user> repos.txt <workdir>` | TSV: first commit, repo, commits, commits by people, Pages status |
| 2 | `readme-summary.sh <workdir>` | README opening lines, to write one-line descriptions |
| 3 | `site-shots.cjs <outdir> https://<user>.github.io <repo>...` | 1080×1920 screenshots of live sites |
| 4 | `gitlab-activity.sh <gitlab-id> 2026-01-01` | Merge requests and created items on GitLab |
| 5 | `git-wrapped.sh <user> 2026 > contributions.json` | Contribution calendar, streak, languages, stars |

The results used in the Reel are saved in `hyperframes/github-2026/data/` and `contributions.json`.
