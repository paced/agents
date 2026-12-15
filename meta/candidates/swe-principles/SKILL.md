---
name: swe-principles
description: "Use when a role needs an engineering principle: boundaries, types, roots, levers, proof, restraint, context, concurrency, migrations, and design space. Read only the reference you need."
---

# Principles

One line per principle. Read only the reference that applies; do not load all 21.

| Principle | Use when | Reference |
| --- | --- | --- |
| Boundary discipline | Validation, error handling, or adapters cross a system boundary. | [references/principle-boundary-discipline.md](references/principle-boundary-discipline.md) |
| Build the lever | Non-trivial work where a script, codemod, generator, or check would do or prove it. | [references/principle-build-the-lever.md](references/principle-build-the-lever.md) |
| Encode lessons in structure | You are repeating an instruction or correction. | [references/principle-encode-lessons-in-structure.md](references/principle-encode-lessons-in-structure.md) |
| Exhaust the design space | A novel UI or architecture decision has no precedent. | [references/principle-exhaust-the-design-space.md](references/principle-exhaust-the-design-space.md) |
| Experience first | Product, UX, or scope tradeoffs arise. | [references/principle-experience-first.md](references/principle-experience-first.md) |
| Fix root causes | Debugging a symptom. | [references/principle-fix-root-causes.md](references/principle-fix-root-causes.md) |
| Foundational thinking | Before writing logic; core types and data shape are in play. | [references/principle-foundational-thinking.md](references/principle-foundational-thinking.md) |
| Guard the context window | Context fills up or bulk work can move to subagents. | [references/principle-guard-the-context-window.md](references/principle-guard-the-context-window.md) |
| Laziness protocol | Refactoring, or tempted to add an abstraction. | [references/principle-laziness-protocol.md](references/principle-laziness-protocol.md) |
| Make operations idempotent | Commands or loops must survive crashes, restarts, or retries. | [references/principle-make-operations-idempotent.md](references/principle-make-operations-idempotent.md) |
| Migrate callers then delete legacy APIs | Introducing a new internal API while old callers exist. | [references/principle-migrate-callers-then-delete-legacy-apis.md](references/principle-migrate-callers-then-delete-legacy-apis.md) |
| Minimize reader load | Code is hard to trace. | [references/principle-minimize-reader-load.md](references/principle-minimize-reader-load.md) |
| Model the domain | Stateful logic branches a lot or repeats shape assumptions. | [references/principle-model-the-domain.md](references/principle-model-the-domain.md) |
| Outcome-oriented execution | Planned rewrites and migrations. | [references/principle-outcome-oriented-execution.md](references/principle-outcome-oriented-execution.md) |
| Prove it works | Before declaring done. | [references/principle-prove-it-works.md](references/principle-prove-it-works.md) |
| Redesign from first principles | Fitting a new requirement into an existing design. | [references/principle-redesign-from-first-principles.md](references/principle-redesign-from-first-principles.md) |
| Separate before serializing shared state | Concurrent actors may share a file, branch, key, or state. | [references/principle-separate-before-serializing-shared-state.md](references/principle-separate-before-serializing-shared-state.md) |
| Sequence verifiable units | Multi-step work and commits. | [references/principle-sequence-verifiable-units.md](references/principle-sequence-verifiable-units.md) |
| Subtract before you add | Before an addition, refactor, or rewrite. | [references/principle-subtract-before-you-add.md](references/principle-subtract-before-you-add.md) |
| Test behavior, not implementation | Writing, changing, or keeping a test. | [references/principle-test-behavior-not-implementation.md](references/principle-test-behavior-not-implementation.md) |
| Type system discipline | Designing types or reviewing a signature. | [references/principle-type-system-discipline.md](references/principle-type-system-discipline.md) |
