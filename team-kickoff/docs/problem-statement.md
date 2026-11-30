# Problem Statement — Deadline Desk

> Example for Lab 01, M0. Replace the names and details with your team's real problem before submitting.

## The user

**Lan**, a second-year Computer Science student who leads a 5-person project team. She is also taking four other courses and works part-time on weekends.

## The pain

Lan's team coordinates across three places: a Messenger group for chat, GitHub for code, and the LMS for deadlines. Every evening she scrolls the chat to answer “what is left?” and rebuilds the task list by hand. Last sprint the team missed the peer-review deadline because the item was only mentioned once, in a chat message nobody pinned.

**Cost:** roughly 20 minutes a day of manual status collection, plus one missed deadline per sprint. The real cost is trust — Lan cannot tell whether “almost done” means today or next week.

## What exists today

- Messenger / Zalo group chat: fast, but no state, no owner, no due date.
- GitHub issues: good for code, but the team does not use it for non-code tasks.
- A shared spreadsheet: updated by Lan alone, stale within a day.

## The product (one sentence)

A lightweight team board that turns a 30-second daily check-in into an up-to-date *To do / Doing / Done* view with one owner and one due date per task.

## Why this team can build it

The course already requires a React + Vite app, Git workflow and a small backend later. The first increment is a local-first board; integrations can wait.

## Success signal

- Lan spends **under 2 minutes a day** collecting status.
- The team completes **three consecutive weeks with no missed internal deadline**.
- Every task has an owner and a due date; no “orphan” tasks at the weekly review.

## Out of scope for M1

- Grades, LMS integrations, chat bots, mobile apps, and AI-generated task breakdowns.
- Anything that requires access to a student's private LMS data.

## Open questions

1. Is a daily check-in realistic, or should the board update only at stand-up?
2. Who owns a task when the assignee is absent — the lead or the team?
3. Do we need per-course boards, or is one board per team enough?
