#!/usr/bin/env bash
# Builds and renders one of the repo's videos. Run scripts/setup.sh first.
#
#   scripts/render.sh campaign                  G.S.R. 864(E) campaign video
#   scripts/render.sh poverty                   India poverty data explainer (World Bank brief)
#   scripts/render.sh weights                   Weight-Space Programming explainer, 59 s and full 2 min
#   scripts/render.sh qwengpu                   qgpu (a GPU compiled into Qwen's weights) explainer
#   scripts/render.sh camps                     Swecha medical-camps: donation 55 s, Thanksgiving 57 s, 5-year milestone 73 s (photos kept local)
#   scripts/render.sh roundup                   2026 roundup Reel (silent, 1:11)
#   scripts/render.sh github                    GitHub projects Reel, Sep–Dec 2026 (silent, 1:21)
#   scripts/render.sh openweights               Open-weights models without a manual, in Telugu, with Indic token-tax figures (3:46)
#   scripts/render.sh foodpolitics              Plate & Power: content explainer of The Meat of the Matter
#   scripts/render.sh pulmonology               Pulmonology lecture: ventilation, perfusion, diffusion (landscape)
#   scripts/render.sh telugufindings            Telugudanam findings explainer (2:36, five modules)
#   scripts/render.sh telugudanam               Telugudanam museum walkthrough (screen recordings)
#   scripts/render.sh earlyindians              Early Indians atlas walkthrough (screen recordings)
#   scripts/render.sh volunteer                 Corpus Volunteer Compute explainer (landscape, for the README)
#   scripts/render.sh workbench                 AI Workbench Workshop pitch (88 s)
#   scripts/render.sh masala                    Masala Lab Atlas walkthrough (79 s) and teaser (44 s)
#   scripts/render.sh papers [--episode N]      "Papers, explained" Shorts (all, or one)
#   scripts/render.sh roots [--part N] [--style glass|brutal]
#                                               Roots of Capitalism Shorts
#   scripts/render.sh release-card ['{"version":"v1.0.0","title":"..."}']
#   scripts/render.sh remotion ['{"titleText":"..."}']
#
# MP4s are written to each project's renders/ folder (gitignored).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
HF="$ROOT/hyperframes"

usage() { sed -n '2,14p' "$0" | sed 's/^# \{0,1\}//'; }
[ $# -ge 1 ] || { usage; exit 1; }
target="$1"
shift

if [ -x "$ROOT/.venv/bin/python" ]; then
  export HYPERFRAMES_PYTHON="${HYPERFRAMES_PYTHON:-$ROOT/.venv/bin/python}"
fi

# Builds with node, then lints and renders every folder under build/.
render_builds() {
  local project="$1"
  shift
  (cd "$HF/$project" && node build.mjs "$@")
  mkdir -p "$HF/$project/renders"
  for dir in "$HF/$project"/build/*/; do
    local name
    name="$(basename "$dir")"
    echo "==> $project/$name"
    (cd "$dir" && npx hyperframes lint >/dev/null && npx hyperframes render --output "../../renders/$name.mp4")
  done
  echo "Rendered into hyperframes/$project/renders/"
}

case "$target" in
  campaign)
    render_builds campaign-gsr864e "$@"
    ;;
  weights)
    rm -rf "$HF/explainer-weight-space/build"/qwengpu-*/
    (cd "$HF/explainer-weight-space" && node build.mjs --script script-full.json)
    render_builds explainer-weight-space "$@"
    ;;
  qwengpu)
    rm -rf "$HF/explainer-weight-space/build"/weight-space-*/
    render_builds explainer-weight-space --script script-qwengpu.json
    ;;
  camps)
    (cd "$HF/campaign-medical-camps" && node build.mjs --script script-thanks.json && node build.mjs --script script-5years.json)
    render_builds campaign-medical-camps "$@"
    ;;
  roundup)
    render_builds roundup-2026 "$@"
    ;;
  github)
    render_builds github-2026 "$@"
    ;;
  openweights)
    render_builds explainer-open-weights-te "$@"
    ;;
  foodpolitics)
    render_builds explainer-food-politics "$@"
    ;;
  pulmonology)
    render_builds explainer-pulmonology "$@"
    ;;
  telugufindings)
    render_builds explainer-telugu-findings "$@"
    ;;
  telugudanam)
    render_builds explainer-telugudanam "$@"
    ;;
  earlyindians)
    render_builds explainer-early-indians "$@"
    ;;
  volunteer)
    render_builds explainer-volunteer-compute "$@"
    ;;
  workbench)
    render_builds explainer-ai-workbench "$@"
    ;;
  masala)
    (cd "$HF/explainer-masala-lab" && node build.mjs --script script-glimpse.json)
    render_builds explainer-masala-lab "$@"
    ;;
  poverty)
    render_builds explainer-india-poverty "$@"
    ;;
  papers)
    rm -rf "$HF/shorts-papers/build"/ep*/
    render_builds shorts-papers "$@"
    ;;
  roots)
    rm -rf "$HF/shorts-roots-of-capitalism/build"/0*/
    render_builds shorts-roots-of-capitalism "$@"
    ;;
  release-card)
    vars="${1:-{\}}"
    mkdir -p "$HF/release-card/renders"
    (cd "$HF/release-card" && npx hyperframes render --variables "$vars" --strict-variables --output renders/release-card.mp4)
    echo "Rendered hyperframes/release-card/renders/release-card.mp4"
    ;;
  remotion)
    props="${1:-{\}}"
    (cd "$ROOT/remotion" && npx remotion render TitleCard out/video.mp4 --props="$props")
    echo "Rendered remotion/out/video.mp4"
    ;;
  -h | --help | help)
    usage
    ;;
  *)
    echo "Unknown project: $target" >&2
    usage
    exit 1
    ;;
esac
