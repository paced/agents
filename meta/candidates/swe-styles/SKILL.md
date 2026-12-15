---
name: swe-styles
description: "Use when asked for minimal code, caveman/terse replies, or fewer tokens."
---

# Styles

Two independent choices. Take both when both fit.

## Code

- [Minimal](references/minimal/README.md) — build the smallest complete system, not the smallest
  diff. Start at `standard`.
- [Minimal modes](references/minimal/modes.md) — `lite`, `standard`, `strict`, and how to switch.

## Reply

- [Caveman](references/caveman/caveman.md) — answer first, cut ceremony, keep every fact. The
  default caveman mode.
- [Ultracave](references/caveman/ultracave.md) — fragments, one word when one word is enough.
- [Megacave](references/caveman/megacave.md) — Classical Chinese (文言文), technical terms
  verbatim.

## How they compose

Minimal governs what you build. Caveman governs how you say it. Neither changes code, commands,
paths, numbers, or exact error strings.

`/caveman`, `/ultracave`, and `/megacave` are upstream command names. Here, load this skill and say
"caveman mode"; stop with "stop caveman".

Caveman is the upstream skill from [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman),
Apache-2.0. See [UPSTREAM.md](references/caveman/UPSTREAM.md). "Caveman" is a trademark of Julius
Brussee; this copy is not affiliated.
