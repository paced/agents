# ADR format

ADRs live in `docs/adr/` and are numbered in sequence: `0001-slug.md`, `0002-slug.md`, and so on.
Create `docs/adr/` lazily, when the first ADR is needed.

## Template

```md
# {Short title of the decision}

{One to three sentences: the context, the decision, and the reason.}
```

That is the whole format. An ADR can be a single paragraph. The value is in recording that a
decision was made and why, not in filling out sections.

## Optional sections

Include these only when they add real value. Most ADRs will not need them.

- **Status** frontmatter (`proposed | accepted | deprecated | superseded by ADR-NNNN`): useful when
  decisions get revisited.
- **Considered options**: only when the rejected alternatives are worth remembering.
- **Consequences**: only when non-obvious downstream effects need calling out.

## Numbering

Scan `docs/adr/` for the highest existing number and add one.

## When to offer an ADR

All three must hold:

1. **Hard to reverse**: changing your mind later costs something meaningful.
2. **Surprising without context**: a future reader will look at the code and wonder why it is like
   this.
3. **The result of a real trade-off**: there were genuine alternatives, and one was picked for
   specific reasons.

If a decision is easy to reverse, skip it: it will just get reversed. If it is not surprising,
nobody will wonder. If there was no real alternative, there is nothing to record beyond "we did the
obvious thing".

## What qualifies

- **Architectural shape.** "This is a monorepo." "The write model is event-sourced; the read model
  is projected into Postgres."
- **Integration patterns between contexts.** "Ordering and Billing communicate through domain
  events, not synchronous HTTP."
- **Technology choices that carry lock-in.** Database, message bus, auth provider, deployment
  target. Not every library: only the ones that would take a quarter to swap.
- **Boundary and scope decisions.** "Customer data is owned by the Customer context; other contexts
  reference it by ID only." The explicit no-s matter as much as the yes-s.
- **Deliberate deviations from the obvious path.** "Manual SQL instead of an ORM because X." Any
  place where a reasonable reader would assume the opposite. These stop the next engineer from
  "fixing" something deliberate.
- **Constraints not visible in the code.** "No AWS, because of the compliance requirement."
  "Responses must stay under 200 ms because of the partner API contract."
- **Rejected alternatives when the rejection is non-obvious.** If GraphQL was considered and REST
  chosen for subtle reasons, record it, or someone will suggest GraphQL again in six months.
