---
name: swe-plan
description: "Use when turning a spec or requirements into a plan, slices, constraints, and verification."
---

# Plan

A plan is the contract between the planner, the executor, and the reviewer. It must be specific
enough that someone with no memory of the conversation can execute it, and small enough that each
task ends in a state that can be checked.

## Four checks

Before writing the plan, answer these:

- **Scope:** what can be deleted before anything is added?
- **Slices:** does each task end in a state that can be verified?
- **Tests:** which test seams are in play, and do they test behavior rather than implementation?
- **Handoff:** can the executor and reviewer work from the plan without re-deriving it?

## Plan shape

- Goal and constraints.
- The files and interfaces the work touches.
- Ordered tasks. Each task names the files, the steps, the tests, the expected result, and the
  commit boundary.
- The verification command or artifact for each task.
- What is explicitly out of scope.

Prefer the smallest plan that covers the work. Do not turn the plan into a spec, a design document,
or a second review.

If the repository has verification commands that are not obvious, state them in `AGENTS.md`, the
system prompt, or a skill. The plan names the command or artifact that proves each task.

## References

- [references/plan-template.md](references/plan-template.md) — the detailed plan document template
  and task-sizing guidance.
- [references/plan-tasks/README.md](references/plan-tasks/README.md) — turning a spec into ordered,
  verifiable tasks.
- [references/figure-it-out/README.md](references/figure-it-out/README.md) — designing a workflow
  for large, ambiguous, multi-part work.
- [references/plan-document-reviewer-prompt.md](references/plan-document-reviewer-prompt.md) — an
  optional prompt for checking the plan before handoff.
- [references/constraints/README.md](references/constraints/README.md) — the quality bar and floor guard.

When the plan is approved, use `swe-build`.
