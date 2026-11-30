# Team Board — structured prompt version

Built from the Lab 01 structured prompt (Goal · Context · Constraints · Examples · Steps).

## Stack

- React 19 + TypeScript
- Vite 8
- Plain CSS (no UI library)
- `localStorage` (no backend)

## Source files

| File | Responsibility |
|---|---|
| `src/main.tsx` | Mounts React into `#root`. |
| `src/App.tsx` | Board UI, form, column rendering, storage sync. |
| `src/board.ts` | Task model, validation, persistence, move/delete logic. |
| `src/styles.css` | All layout and styling. |

That is 4 source files, inside the “at most 5” constraint. Config files are separate.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production check:

```bash
npm run build
npm run preview
```

## Behaviour checked in the lab

- Empty title → inline error, no task created.
- Title at 80 chars → accepted. Longer input is capped at 80 by `maxLength`; `validateTitle` also rejects >80 if state is set another way.
- Reload → tasks survive because every change is saved to `localStorage`.
- Corrupted `localStorage` JSON → board falls back to empty instead of crashing.
- Two tabs open → `storage` events reload the board in the other tab.
- Moving a task clamps at To do / Done; delete removes it.
