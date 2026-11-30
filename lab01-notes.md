# Lab 01 — From Prompt to Running App

**Session:** 1 / 10 · **Date:** 2026-11-30
**Demo run by:** OpenCode coding agent (DeepSeek V4.1 Flash) in `Demo/Lab01/`
**Note:** `claude --version` returns `2.1.185`, but the Claude Code CLI is not logged in on this machine (`Not logged in · Please run /login`). The same lab was therefore executed with OpenCode's agent. The workflow — prompt, approve, run, verify — is identical; only the approval UI differs.

## Pre-flight check

| Command | Result |
|---|---|
| `git --version` | `git version 2.50.1.windows.1` |
| `node -v` | `v22.17.0` |
| `npm -v` | `10.9.2` |
| `claude --version` | `2.1.185 (Claude Code)` — installed, not logged in |

---

## Part A — Vague prompt (25 min)

Folder: `team-board-vague/` · Prompt sent exactly as written:

```text
make me a team task board app
```

### What the agent chose

- **Stack:** plain HTML, CSS and JavaScript. No React, no TypeScript, no Vite, no `package.json`.
- **Files:** 3 source files — `index.html`, `styles.css`, `app.js`.
- **Commands:** none required to run; the page opens directly. (`npx serve .` is optional.)
- **Unasked additions:** an assignee field, delete buttons, per-column counters, responsive CSS.

### What works

- Add a task to *To do*.
- Move a task left/right between *To do*, *Doing*, *Done*.
- Delete a task; column counters update.
- Layout is usable on desktop and mobile.

### What does not work

- **Reload wipes every task.** The list is a plain `const tasks = []`; nothing is written to `localStorage`.
- Whitespace-only titles are accepted and render as a blank card.
- Titles have no length limit (81+ characters accepted).
- No created date is stored or shown.
- No validation, no tests, no error messages.

### Evidence (headless Chrome, 2026-11-30)

| Step | Result |
|---|---|
| Add `Write PRD draft` | 1 card, 0 storage keys |
| Add `"   "` (spaces) | 2 cards, blank card created |
| Add 81-character title | 3 cards, accepted |
| Reload page | **0 cards**, `localStorage` still empty |

---

## Part B — Structured prompt (25 min)

Folder: `team-board-structured/`

### Prompt used

The template from the lab was kept, with three additions: explicit behaviour for the 80-character boundary, a definition of what counts as a “source file”, and a request to handle reload/corrupt-storage edge cases.

```text
Goal: Build a "Team Board" web app to track a small team's tasks.

Context: This is a learning exercise. Users are 4-5 students. No login needed.

Constraints:
- React + Vite + TypeScript, no backend yet. Store data in localStorage.
- Three columns: To do, Doing, Done.
- Each task has: title (required, max 80 chars), assignee (optional), created date.
- Keep it to at most 5 source files (files under src/; config files do not count).
- No UI library; use plain CSS.

Example of a task:
{ "title": "Write PRD draft", "assignee": "Lan", "status": "todo" }

Steps:
1. First show me a short plan (files + responsibilities). Wait for my OK.
2. Then create the project and implement it.
3. Tell me the exact commands to run it.
4. List 3 edge cases you handled.
```

**Plan gate:** the first plan proposed 5 files. It was trimmed to 4 source files (`main.tsx`, `App.tsx`, `board.ts`, `styles.css`) so the file budget stayed clear; persistence, validation and storage errors live in `board.ts`.

### What the agent chose

| Item | Version / choice |
|---|---|
| React | 19.3.1 (`react`, `react-dom`) |
| Vite | 8.4.0 |
| TypeScript | 5.9.3 |
| Styling | one plain CSS file |
| Storage | `localStorage` key `team-board.tasks.v1` |
| Source files | 4 under `src/` |
| Config / support files | `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts` |

### Commands that actually run it

```bash
cd Demo/Lab01/team-board-structured
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit && vite build — passed
```

Both app folders are committed on `main` and pushed to
`git@github.com:Xuntacdor/team-board.git`:

```text
a881cf8 Lab 01: Team Board demo (vague + structured)
```

### Edge-case checks (headless Chrome)

| Check | Expected | Observed |
|---|---|---|
| Empty title → Add | Inline error, no task | `Title is required.`, count stayed 1 |
| 80-character title | Accepted | Accepted, count 2 |
| 81-character title | Rejected | `Title must be 80 characters or fewer.` |
| Reload after adding 2 tasks | Both survive | To do 1, Doing 1, stored 2 |
| Move task to *Doing*, then reload | Status survives | Status stayed *Doing* |
| Corrupted JSON in localStorage | No crash | Falls back to empty board (code path in `loadTasks`) |
| Two tabs open | Both stay in sync | `storage` listener reloads board (code path) |

`maxLength={80}` also stops normal typing/pasting above 80; `validateTitle` is the second line of defence that was exercised programmatically.

---

## Part C — Compare and spot the hallucination

### Comparison table

| Question | Vague prompt | Structured prompt |
|---|---|---|
| Stack chosen | Plain HTML/CSS/JS, no build step | React 19.3.1 + Vite 8.4.0 + TypeScript 5.9.3 |
| Files created | 3 source files | 4 source files + 4 config/support files |
| Requirements met (out of 5) | **2 / 5** | **5 / 5** |
| Bugs you found | Reload loses all tasks; blank titles; no 80-char limit; no created date | None in the tested flows; storage corruption is handled |
| Fixes you had to ask for | Add persistence; trim + require title; enforce 80 chars; add created date | None — the plan covered them before coding |

The five requirements used for the score: (1) React + Vite + TypeScript, (2) `localStorage`, (3) three columns, (4) title required and ≤ 80 chars, (5) at most 5 source files with plain CSS.

### Version question — checked, not taken on faith

Question asked in the structured project:

```text
Which version of React did you use, and which React APIs in this code are deprecated?
```

- A fresh agent with **no file access** would not name an exact version; it said “by 2026 the current line is React 19.x” and named the real legacy APIs (`ReactDOM.render`, `ReactDOM.hydrate`, `componentWillMount`, string refs, `findDOMNode`). That answer is broadly correct, so it is **not** a hallucination.
- Checked in the repo: `package.json` and `npm ls` both say **React 19.3.1**. `src/main.tsx` uses `createRoot` from `react-dom/client`, not `ReactDOM.render`. No deprecated React API is used in this app.
- Lesson: an answer that sounds right is not evidence. The version number only became trustworthy after opening `package.json`.

### Documented wrong assumptions (with evidence)

1. **Vague run: “an in-memory array is enough for a team board.”** The app looks finished while the tab is open, but `localStorage` stayed empty (`Object.keys(localStorage)` → `[]`) and a reload produced **0 cards**. Persistence was an unstated requirement the vague prompt never forced the agent to consider.
2. **Agent assumption: “`npm run preview -- --port 4173` forwards the port flag to Vite.”** Wrong: npm passed `4173` as Vite's positional **root**, so Vite looked for `4173/dist` and exited with `The directory "dist" does not exist`. Fix: run `npx vite preview --port 4173` directly (or put the flags in the npm script).

Both are plausible claims that the files and commands disprove — the same failure mode as a hallucinated API.

---

## Part D — Team kick-off (M0)

The GitHub side needs the team's real accounts, so this demo includes the local starter instead of creating an empty repo under someone else's name:

- `team-kickoff/docs/problem-statement.md` — a filled example naming one user and one pain.
- `team-kickoff/README.md` — M0 checklist and the exact `gh` commands for the Tech lead.

Remaining steps for the real team (before Session 2):

1. Tech lead creates **one** GitHub repo and adds all members + instructor.
2. Protect `main`: require a pull request before merging.
3. Replace the example problem statement with the team's own and push it.
4. Submit the repo link on the LMS.

---

## Exit ticket

1. **Something the agent did that I did not ask for:** the vague run invented an assignee field, delete buttons and column counters on its own.
2. **Prompt rule that made the biggest difference:** **Constraints** — naming the stack, the 80-character rule and the 5-file budget turned “a board that looks done” into a board whose behaviour could be checked.
