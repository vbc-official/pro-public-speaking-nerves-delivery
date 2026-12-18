#!/usr/bin/env python3
"""Python runner and input validator for pro-public-speaking-nerves-delivery."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "488",
  "slug": "pro-public-speaking-nerves-delivery",
  "title": "Structuring Engaging Talks, Rehearsals, and Q&A Handling",
  "description": "Helps speakers structure compelling talks, build clean visual slides, rehearse effectively to manage nerves, and handle tough live Q&A sessions with composure.",
  "category": "Career, Productivity & Creator",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Topic & Core Takeaway",
      "detail": "Subject matter and the single key idea or action the audience should leave with."
    },
    {
      "field": "Audience Profile",
      "detail": "Technical level, role, pain points, and why they care about this topic."
    },
    {
      "field": "Time Limit & Format",
      "detail": "Total slot duration (e.g., 5-min lightning, 20-min meetup, 45-min keynote + Q&A) and virtual vs. in-person."
    },
    {
      "field": "Speaking Challenges",
      "detail": "Specific concerns (fast talking, filler words, live demo risk, tough Q&A)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Lock the Core Thesis and Narrative Arc",
      "actions": [
        "Write a 1-sentence talk thesis and 3 supporting pillars.",
        "Structure the arc: Hook (0-2m) -> Problem/Stakes -> 3 Core Insights/Demos -> Memorable Call-to-Action."
      ]
    },
    {
      "stepTitle": "Storyboard Slides & Live Demo Fallbacks",
      "actions": [
        "Outline slide-by-slide headlines (each slide title states a takeaway, not a generic label like 'Architecture').",
        "Prepare pre-recorded video or screenshot backups for any live demo."
      ]
    },
    {
      "stepTitle": "Script the Opening 90 Seconds & Transitions",
      "actions": [
        "Write and memorize the first 60-90 seconds verbatim so adrenaline settles smoothly into conversational flow.",
        "Use bulleted speaker notes (not full scripts) for the middle body."
      ]
    },
    {
      "stepTitle": "Execute 3-Stage Rehearsal Protocol",
      "actions": [
        "Run 1) Seated timing pass, 2) Standing full-voice pass with timer and recording, 3) Cut 15% of content if over 85% of time limit.",
        "Practice 2-second deliberate pauses after key points to replace 'um/uh' filler words."
      ]
    },
    {
      "stepTitle": "Prepare Q&A Bridging & Tough-Question Scripts",
      "actions": [
        "Draft answers for the 5 most likely tough or skeptical questions.",
        "Practice the Q&A loop: Listen -> Repeat/Reframe for the room -> Answer concisely (30-45s) -> Bridge or offer offline follow-up."
      ]
    }
  ],
  "rules": [
    "85% Time Budget Rule: Aim to finish your prepared talk in 85% of the allotted time (e.g., 17 min for a 20-min slot).",
    "1-Idea-Per-Slide Rule: Split crowded slides into two clean slides rather than shrinking font size below 24pt.",
    "Q&A 'I Don't Know' Formula: 'Great question - I don't have the exact number in front of me, but here is how I'd find out / let's connect right after.'"
  ],
  "pitfalls": [
    "Opening with 5 minutes of tedious bio and agenda slides instead of an immediate hook.",
    "Reading dense bullet paragraphs off the screen while facing away from the audience.",
    "Rushing through the final 10 slides because the first half ran over time.",
    "Getting defensive or rambling for 4 minutes on a single Q&A question."
  ],
  "checklist": [
    "Talk narrative outline with 1-sentence thesis and 3 pillars.",
    "Slide-by-slide storyboard with takeaway headlines.",
    "Memorized 90-second opening script and transition cues.",
    "3-stage rehearsal tracker and Q&A response cheat sheet."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
