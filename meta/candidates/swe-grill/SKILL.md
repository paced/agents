---
name: swe-grill
description: "Use to grill a plan, decision, or design; brainstorm intent and turn it into a questionnaire."
---

Interview the user until you share one understanding of the plan. Treat the design as a tree: every
decision branches into the decisions that hang off it.

## Rounds

Work the tree in rounds. The **frontier** is every decision whose prerequisites are already settled:
the questions you can ask now without guessing at answers you have not heard. Ask the whole frontier
in one round, then wait.

Asking one question at a time wastes the user's attention. Asking past the frontier guesses at
answers.

Format each round:

```text
❓ **Q1** — **<question title>**: <question body, possibly several paragraphs or options>

➡️ <your recommended answer>

---

❓ **Q2** — ...
```

Number the questions, recommend an answer for each, and say why the recommendation wins when the
choice is close.

Each round of answers pushes the frontier outward and unblocks questions that depended on those
decisions. Recompute the frontier and ask the next round. A question whose answer depends on another
question still open belongs to a later round.

## Facts versus decisions

Facts are your job. If a question needs something from the environment (a file, a dependency, a
config value, how the code actually works), look it up yourself. Never ask the user for what you can
check.

Decisions are the user's. Put each one to them and wait. Do not answer for them from inference.

A lookup still running is an unsettled prerequisite, so only questions downstream of it wait. Ask
the rest of the frontier now.

## Documenting as you go

In a working directory, or when the user says "grill with docs", also apply
`swe-documentation` alongside the interview:

- When a term is resolved, write it into `CONTEXT.md` immediately, using its format.
- When a decision meets the ADR bar (hard to reverse, surprising without context, a real trade-off),
  offer an ADR.
- Challenge terms against the existing glossary, sharpen fuzzy language, and test domain
  relationships with concrete scenarios.

The interview surfaces the terms, the glossary keeps later rounds precise, and the ADRs record what
the interview settled. Outside a repo, or when the user wants a pure conversation, skip the files.

## Done

The session ends when the frontier is empty: every branch visited, nothing left silently assumed. Do
not start building until the user confirms you share the understanding.

## Intent interviews

When the frontier is not clear yet, and you need a one-question-at-a-time intent interview before
grilling, see [references/interview/README.md](references/interview/README.md).

## References

- [Brainstorm](references/brainstorm/README.md) — intent and design gate.
- [Questionnaire](references/to-questionnaire/README.md) — turn an interview into a written questionnaire.
