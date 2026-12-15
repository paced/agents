---
name: swe-build
description: "Use when executing a plan or working towards a goal: routes to inline, subagent, incremental, TDD, debug, worktree, finish-branch, fan-out, languages, CLI, git, and spikes."
---

# Build

Execute the plan with the smallest workflow that fits. The loop is:

1. No plan yet? Call the `planner` subagent.
2. Execute the plan. Verify each unit before moving to the next.
3. Before finishing, call the `reviewer` subagent with the plan, diff, and verification evidence.
4. Fix critical findings, then re-review.
5. Finish only when the reviewer approves.

Do not re-derive the plan. Do not stop between tasks to ask whether to continue. Stop only for an
irreversible or destructive action, a security-sensitive action, a side effect outside the worktree
that norms say to ask about first, or a plan too broken to proceed.

## Which workflow

| Situation | Workflow |
| --- | --- |
| Default: the plan is explicit and you are implementing inline | [references/inline.md](references/inline.md) |
| Long plan, independent tasks, want a fresh implementer and reviewer per task | [references/subagent/README.md](references/subagent/README.md) |
| Multi-file change, thin vertical slices, verify each slice | [references/incremental/README.md](references/incremental/README.md) |
| Test-first work, red-green-refactor, or a bug with a failing test | [references/tdd/README.md](references/tdd/README.md) |
| Broken, failing, slow, or unknown cause | [references/debug/README.md](references/debug/README.md) |
| Need an isolated workspace before touching the main branch | [references/worktrees/README.md](references/worktrees/README.md) |
| Plan complete; merge, open a PR, or clean up the branch | [references/finish-branch/README.md](references/finish-branch/README.md) |
| N parallel workers or a swarm | [references/fan-out/README.md](references/fan-out/README.md) |

Read one workflow. Add another only when the situation changes; do not load the whole set.

## Build references

- Languages: [Go](references/languages/go/README.md), [JS/TS](references/languages/js/README.md), [Python](references/languages/python/README.md)
- [Create a CLI](references/create-cli/README.md)
- [Git workflow](references/git-workflow/README.md)
- [Parallel candidates](references/parallel-candidates/README.md)
- [Spike](references/spike/README.md)
- [Styles](../swe-styles/SKILL.md) — minimal code and terse voice.
