#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
