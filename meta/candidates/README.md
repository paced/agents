# Candidate skills

Skills kept out of `~/.agents/skills` so they are not loaded into every session. The directory keeps
the normal skill layout (`<name>/SKILL.md` plus its `references/`), so a skill can be moved back or
read in place.

Import one when a task actually calls for it: read its `SKILL.md` from this directory (or through
`~/.dotfiles/meta/ai/candidates/...`). Skills listed as stubs also have a placeholder `SKILL.md` in
`~/.agents/skills`.

| Skill | Use when |
| --- | --- |
| [clarify](clarify/SKILL.md) | The last message did not land, such as "wait, what" or "I don't follow". |
| [create-skill](create-skill/SKILL.md) | Writing or editing a SKILL.md, AGENTS.md, or other agent-facing docs. |
| [design](design/SKILL.md) | Designing, building, changing, or reviewing a UI. |
| [research](research/SKILL.md) (stub) | A topic needs research from primary sources, captured in the repo. |
| [swe-architecture](swe-architecture/SKILL.md) (stub) | Shaping modules, boundaries, interfaces, or an architecture sketch. |
| [swe-build](swe-build/SKILL.md) (stub) | Executing a plan: inline, subagent, incremental, TDD, debug, worktree, fan-out. |
| [swe-devops](swe-devops/SKILL.md) (stub) | CI/CD, migrations, observability, launch, and production operations. |
| [swe-documentation](swe-documentation/SKILL.md) | Documenting a codebase: domain vocabulary, CONTEXT.md, ADRs, and models. |
| [swe-explain-change](swe-explain-change/SKILL.md) | A plain explanation of a change, architecture, or decision. |
| [swe-grill](swe-grill/SKILL.md) | Grilling a plan, decision, or design; brainstorming intent into a questionnaire. |
| [swe-plan](swe-plan/SKILL.md) (stub) | Turning a spec or requirements into a plan, slices, constraints, and verification. |
| [swe-pm](swe-pm/SKILL.md) | Working with the issue tracker: setup, triage, specs, tickets, large work. |
| [swe-principles](swe-principles/SKILL.md) (stub) | A role needs an engineering principle; read only the one you need. |
| [swe-retro](swe-retro/SKILL.md) | A retro, weekly review, or "what did I get done". |
| [swe-review](swe-review/SKILL.md) (stub) | Code review, PR review, verification, browser checks, security, performance. |
| [swe-styles](swe-styles/SKILL.md) | Minimal code, caveman/terse replies, or fewer tokens. |
| [teach](teach/SKILL.md) | Explicitly asked to teach a new skill or concept in this workspace. |
| [writing-styles](writing-styles/SKILL.md) | Writing prose in a particular voice: precise, action-first, humanised, technical. |

`references/` holds the shared checklists (accessibility, definition of done, observability,
orchestration patterns, performance, security, testing) that the skills here link to with
`../../../references/`.
