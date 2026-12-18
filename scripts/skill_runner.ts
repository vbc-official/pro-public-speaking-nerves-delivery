import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
