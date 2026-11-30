# Lab 01 demo — From Prompt to Running App

A complete, runnable reproduction of Lab 01: the same Team Board built twice — once from a vague prompt, once from the structured 5-rule prompt — plus the comparison notes and the M0 starter.

## Contents

```text
Demo/Lab01/
├── team-board-vague/          # Part A: plain HTML/CSS/JS, no persistence
├── team-board-structured/     # Part B: React 19 + Vite 8 + TypeScript
├── screenshots/               # Both boards, 1400×1000
├── lab01-notes.md             # Parts A–C, comparison table, wrong assumptions
└── team-kickoff/              # Part D starter + example problem statement
```

## Try both apps

**Vague version** — no install:

```bash
cd Demo/Lab01/team-board-vague
start index.html          # Windows
# or: npx serve .
```

Add a few tasks, then **reload** — they disappear. That is the point.

**Structured version:**

```bash
cd Demo/Lab01/team-board-structured
npm install
npm run dev               # http://localhost:5173
npm run build             # type-check + production build (passes)
```

Try: empty title, 80 vs 81 characters, moving a card, reload, and opening a second tab.

## What to show students

| Moment | File / action |
|---|---|
| Vague prompt → working but forgetful app | `team-board-vague/` |
| Same task with Goal / Context / Constraints / Examples / Steps | `team-board-structured/` |
| Side-by-side result | `screenshots/` |
| Comparison table and evidence | `lab01-notes.md` |
| A confident claim disproved by the repo | “saves automatically” vs empty `localStorage`; the `npm run preview` port mistake |
| Team kick-off | `team-kickoff/` |

## Notes on this reproduction

- `claude --version` reports `2.1.185`, but Claude Code is not logged in here (`Not logged in · Please run /login`). The run used the OpenCode agent; prompts, approvals and verification are the same.
- The vague version is deliberately a plausible “first attempt”, not a strawman: it looks finished until you reload it.
- The structured version passes `tsc --noEmit` and `vite build`; the edge cases in `lab01-notes.md` were checked in headless Chrome.
- `node_modules/` and `dist/` are ignored; run `npm install` before `npm run dev`.

## Clean up

```bash
rm -rf Demo/Lab01/team-board-structured/node_modules Demo/Lab01/team-board-structured/dist
```
