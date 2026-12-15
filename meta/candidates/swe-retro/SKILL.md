---
name: swe-retro
description: "Use for a retro, weekly review, or 'what did I get done' and 'what should change next'."
---

# Retrospective

One skill for looking back and deciding what changes next. Pick the scope first, then use the
existing skill named for the work instead of re-deriving it.

## Scope

1. **Work period** — what shipped over a window of days or weeks.
2. **Learning** — progress against a syllabus or teaching workspace.
3. **Session or agent run** — how a coding session went and what to change in the environment.

## Work period

- Get the raw material from `git log` for the window: authored commits, the real date range, merge
  commits excluded. Use `swe-build` if the history itself needs tidying.
- Group the result into bug fixes, tech debt, and net-new work. Keep it to 2–5 bullets and one short
  classification paragraph.
- If the run kept a trail, read the PR description, notes, or decision notes for the decisions,
  reversals, and evidence that the commit list cannot show.
- Output: the window, the summary, the classification, and at most three things to change next.

## Learning

- Read the teaching workspace maintained by `teach` (mission, learning records,
  lessons, notes) and its multi-session learning-path reference for the plan.
- Compare completed work with the target outcomes. Name recurring blockers and weak concepts.
- Adjust the plan: reinforce, defer, set the next milestone, and define its checkpoint.
- Output: progress summary, blockers, plan changes, next milestone.

## Session or agent run

- Read the session's notes and any verification artifacts.
- Look for navigation, automation, standards, tool-economy, and no-op problems: places where the
  agent had to be told something it should have known, or spent tokens it did not need to.
- Turn each finding into a concrete edit. Use `create-skill` for a new skill or for
  `AGENTS.md` and pointed-at docs.
- Output: findings ordered by severity, the edit each one implies, and what was left open.

## Every retro

- Evidence first. Cite commits, files, logs, or artifacts; do not infer intent from a summary.
- Keep it short: what happened, what it cost, what changes next.
- Do not re-run the work. A retro changes the next attempt, not the last one.
