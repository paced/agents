# CONTEXT.md format

## Structure

```md
# {Context name}

{One or two sentences on what this context is and why it exists.}

## Language

**Order**: {One or two sentences describing the term} _Avoid_: Purchase, transaction

**Invoice**: A request for payment sent to a customer after delivery. _Avoid_: Bill, payment request

**Customer**: A person or organisation that places orders. _Avoid_: Client, buyer, account
```

## Rules

- **Be opinionated.** When several words exist for one concept, pick the best one and list the
  others under `_Avoid_`.
- **Keep definitions tight.** One or two sentences at most. Define what the term is, not what it
  does.
- **Only include terms specific to this context.** General programming concepts (timeouts, error
  types, utility patterns) do not belong, even if the project uses them heavily. Before adding a
  term, ask whether it is unique to this context or common to all code. Only the former belongs.
- **Group terms under subheadings** when natural clusters appear. If every term belongs to one
  cohesive area, a flat list is fine.

## Single or multiple contexts

**One context (most repos):** a single `CONTEXT.md` at the repository root.

**Several contexts:** a `CONTEXT-MAP.md` at the root lists the contexts, where each lives, and how
they relate:

```md
# Context map

## Contexts

- **Ordering** (`./src/ordering/CONTEXT.md`): receives and tracks customer orders
- **Billing** (`./src/billing/CONTEXT.md`): generates invoices and processes payments
- **Fulfilment** (`./src/fulfilment/CONTEXT.md`): manages warehouse picking and shipping

## Relationships

- **Ordering -> Fulfilment**: Ordering emits `OrderPlaced`; Fulfilment consumes it to start picking
- **Fulfilment -> Billing**: Fulfilment emits `ShipmentDispatched`; Billing consumes it to invoice
- **Ordering <-> Billing**: shared types for `CustomerId` and `Money`
```

Decide which structure applies:

- `CONTEXT-MAP.md` exists: read it to find the contexts.
- Only a root `CONTEXT.md` exists: one context.
- Neither exists: create a root `CONTEXT.md` lazily, when the first term is resolved.

With several contexts, work out which one the current topic belongs to. If it is unclear, ask.
