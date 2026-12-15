---
name: swe-documentation
description: "Use when documenting a codebase: domain vocabulary, CONTEXT.md, ADRs, and models."
---

# Documentation and modelling

Write the project's model down: domain vocabulary, `CONTEXT.md`, ADRs, and other models such as UML
when they answer a real question. This is the active discipline: challenge terms, invent edge-case
scenarios, and write the glossary and the decisions down the moment they crystallise. Merely reading
`CONTEXT.md` for vocabulary is not this skill. This skill is for when you are changing the model,
not just consuming it.

Prefer a small diagram that answers one question (class, sequence, state) over a complete UML set.
A diagram that nobody updates is worse than a paragraph that stays true.

## File structure

Most repos have one context:

```text
/
├── CONTEXT.md
├── docs/
│   └── adr/
│       ├── 0001-event-sourced-orders.md
│       └── 0002-postgres-for-write-model.md
└── src/
```

A `CONTEXT-MAP.md` at the root means the repo has several contexts, and the map says where each one
lives:

```text
/
├── CONTEXT-MAP.md
├── docs/
│   └── adr/                          <- system-wide decisions
├── src/
│   ├── ordering/
│   │   ├── CONTEXT.md
│   │   └── docs/adr/                 <- context-specific decisions
│   └── billing/
│       ├── CONTEXT.md
│       └── docs/adr/
```

Create files lazily: only when there is something to write. No `CONTEXT.md` yet means create one
when the first term is resolved. No `docs/adr/` yet means create it when the first ADR is needed.

## During the session

### Challenge against the glossary

When a term conflicts with the existing language in `CONTEXT.md`, call it out immediately: "The
glossary defines 'cancellation' as X, but you seem to mean Y. Which is it?"

### Sharpen fuzzy language

When a term is vague or overloaded, propose a precise canonical term: "You say 'account'. Do you
mean the Customer or the User? Those are different things."

### Discuss concrete scenarios

When domain relationships are being discussed, stress-test them with specific scenarios. Invent
scenarios that probe edge cases and force precision about the boundaries between concepts.

### Cross-reference with code

When the user states how something works, check whether the code agrees. Surface contradictions:
"Your code cancels entire orders, but you just said partial cancellation is possible. Which is
right?"

### Update CONTEXT.md inline

When a term is resolved, update `CONTEXT.md` right there. Do not batch these up. Use the format in
[CONTEXT-FORMAT.md](./CONTEXT-FORMAT.md).

`CONTEXT.md` stays free of implementation detail. It is not a spec, a scratch pad, or a home for
implementation decisions. It is a glossary and nothing else.

### Offer ADRs sparingly

Offer an ADR only when all three hold:

1. **Hard to reverse**: changing your mind later costs something meaningful.
2. **Surprising without context**: a future reader will wonder why it was done this way.
3. **The result of a real trade-off**: there were genuine alternatives, and one was picked for
   specific reasons.

If any of the three is missing, skip the ADR. Use the format in [ADR-FORMAT.md](./ADR-FORMAT.md).

## ADR workflow

For the full decision-record workflow, see [references/adrs/README.md](references/adrs/README.md).
