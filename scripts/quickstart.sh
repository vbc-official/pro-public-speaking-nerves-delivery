#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="488"
SKILL_SLUG="pro-public-speaking-nerves-delivery"
REPO_URL="https://github.com/vbc-official/pro-public-speaking-nerves-delivery.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Topic & Core Takeaway" "Subject matter and the single key idea or action the audience should leave with."
  printf '  - %s: %s\n' "Audience Profile" "Technical level, role, pain points, and why they care about this topic."
  printf '  - %s: %s\n' "Time Limit & Format" "Total slot duration (e.g., 5-min lightning, 20-min meetup, 45-min keynote + Q&A) and virtual vs. in-person."
  printf '  - %s: %s\n' "Speaking Challenges" "Specific concerns (fast talking, filler words, live demo risk, tough Q&A)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Talk narrative outline with 1-sentence thesis and 3 pillars."
  printf '%s\n' "2. [ ] Slide-by-slide storyboard with takeaway headlines."
  printf '%s\n' "3. [ ] Memorized 90-second opening script and transition cues."
  printf '%s\n' "4. [ ] 3-stage rehearsal tracker and Q&A response cheat sheet."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
