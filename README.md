# Structuring Engaging Talks, Rehearsals, and Q&A Handling (Cấu trúc bài nói lôi cuốn, luyện tập kiểm soát tâm lý và xử lý Q&A)

> **Category / Danh mục:** Career, Productivity & Creator | **Repository:** `vbc-official/pro-public-speaking-nerves-delivery` | **License:** MIT

- **EN:** Helps speakers structure compelling talks, build clean visual slides, rehearse effectively to manage nerves, and handle tough live Q&A sessions with composure.
- **VI:** **Cấu trúc bài nói lôi cuốn, luyện tập kiểm soát tâm lý và xử lý Q&A** - Hỗ trợ diễn giả xây dựng cấu trúc bài nói hấp dẫn, slide trực quan gọn gàng, phương pháp tập dượt giảm căng thẳng và ứng xử điềm tĩnh trước các câu hỏi Q&A hóc búa.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Structuring Engaging Talks, Rehearsals, and Q&A Handling** (**Cấu trúc bài nói lôi cuốn, luyện tập kiểm soát tâm lý và xử lý Q&A**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing a conference talk, meetup presentation, webinar, or internal all-hands keynote.
- Transforming a dense technical topic into an engaging narrative with a clear takeaway.
- Overcoming stage fright, pacing issues, or rambling during high-stakes presentations.
- Preparing for unpredictable or adversarial audience Q&A.

**Sample Prompts (EN / VI):**
- *"Use `pro-public-speaking-nerves-delivery` to execute Structuring Engaging Talks, Rehearsals, and Q&A Handling for my current project."*
- *"Áp dụng skill `pro-public-speaking-nerves-delivery` (Cấu trúc bài nói lôi cuốn, luyện tập kiểm soát tâm lý và xử lý Q&A) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Structuring Engaging Talks, Rehearsals, and Q&A Handling."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- One Core Thesis: If the audience remembers only one sentence tomorrow, every slide must serve that sentence.
- Story & Tension Over Info-Dumps: Frame talks around a relatable problem, rising stakes, the breakthrough, and actionable proof.
- Slides Are Visual Anchors, Not Teleprompters: Keep text minimal (<=15-20 words per slide) so listeners focus on you.
- Physiological Calm: Deliberate breathing, strong opening memorization, and vocal pauses eliminate 80% of visible nerves.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Topic & Core Takeaway** | Subject matter and the single key idea or action the audience should leave with. |
| **Audience Profile** | Technical level, role, pain points, and why they care about this topic. |
| **Time Limit & Format** | Total slot duration (e.g., 5-min lightning, 20-min meetup, 45-min keynote + Q&A) and virtual vs. in-person. |
| **Speaking Challenges** | Specific concerns (fast talking, filler words, live demo risk, tough Q&A). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Topic & Core Takeaway": "<Subject matter and the single key idea or action>",
  "Audience Profile": "<Technical level, role, pain points, and why they>",
  "Time Limit & Format": "<Total slot duration (e.g., 5-min lightning, 20-m>",
  "Speaking Challenges": "<Specific concerns (fast talking, filler words, l>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Lock the Core Thesis and Narrative Arc
  - Write a 1-sentence talk thesis and 3 supporting pillars.
  - Structure the arc: Hook (0-2m) -> Problem/Stakes -> 3 Core Insights/Demos -> Memorable Call-to-Action.

### Step 2: Storyboard Slides & Live Demo Fallbacks
  - Outline slide-by-slide headlines (each slide title states a takeaway, not a generic label like 'Architecture').
  - Prepare pre-recorded video or screenshot backups for any live demo.

### Step 3: Script the Opening 90 Seconds & Transitions
  - Write and memorize the first 60-90 seconds verbatim so adrenaline settles smoothly into conversational flow.
  - Use bulleted speaker notes (not full scripts) for the middle body.

### Step 4: Execute 3-Stage Rehearsal Protocol
  - Run 1) Seated timing pass, 2) Standing full-voice pass with timer and recording, 3) Cut 15% of content if over 85% of time limit.
  - Practice 2-second deliberate pauses after key points to replace 'um/uh' filler words.

### Step 5: Prepare Q&A Bridging & Tough-Question Scripts
  - Draft answers for the 5 most likely tough or skeptical questions.
  - Practice the Q&A loop: Listen -> Repeat/Reframe for the room -> Answer concisely (30-45s) -> Bridge or offer offline follow-up.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- 85% Time Budget Rule: Aim to finish your prepared talk in 85% of the allotted time (e.g., 17 min for a 20-min slot).
- 1-Idea-Per-Slide Rule: Split crowded slides into two clean slides rather than shrinking font size below 24pt.
- Q&A 'I Don't Know' Formula: 'Great question - I don't have the exact number in front of me, but here is how I'd find out / let's connect right after.'

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Opening with 5 minutes of tedious bio and agenda slides instead of an immediate hook.
- [!] Reading dense bullet paragraphs off the screen while facing away from the audience.
- [!] Rushing through the final 10 slides because the first half ran over time.
- [!] Getting defensive or rambling for 4 minutes on a single Q&A question.

### Verification Checklist
- [ ] Talk narrative outline with 1-sentence thesis and 3 pillars.
- [ ] Slide-by-slide storyboard with takeaway headlines.
- [ ] Memorized 90-second opening script and transition cues.
- [ ] 3-stage rehearsal tracker and Q&A response cheat sheet.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pro-public-speaking-nerves-delivery.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pro-public-speaking-nerves-delivery` (Windows) or `~/.gemini/config/plugins/pro-public-speaking-nerves-delivery` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pro-public-speaking-nerves-delivery/` into `.agents/skills/pro-public-speaking-nerves-delivery` or `.claude/skills/pro-public-speaking-nerves-delivery`.

### Repository Layout / Cấu trúc tệp
```text
pro-public-speaking-nerves-delivery/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pro-public-speaking-nerves-delivery/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
