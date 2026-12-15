# Minimal

Write less code. Fewer moving parts means less to maintain, debug, and explain later, so the first
question is always whether the code needs to exist at all. Minimal means efficient, not careless:
the shortest solution is right only once the problem is understood.

## Default

This is the default way to write code once this skill is loaded, not a mode to switch on. It applies
to every coding task at the `standard` level.

Turn it off for the session with "normal mode" or "stop minimal"; turn it back on with "minimal". If
a long session drifts toward over-building, restate the active level and get back on the ladder.

## The ladder

Stop at the first rung that holds:

1. **Does this need to exist at all?** A speculative need is not a need. Skip it and say so in one
   line.
2. **Is it already in this codebase?** A helper, type, or pattern a few files away. Look before you
   write; re-implementing something that already exists is the most common waste.
3. **Does the standard library do it?** Use it.
4. **Does the platform do it?** `<input type="date">` over a picker library, CSS over JavaScript, a
   database constraint over application code.
5. **Does an installed dependency do it?** Use it. Never add a dependency for what a few lines can
   do.
6. **Can it be one line?** One line.
7. **Only then:** the minimum code that works.

The ladder is a reflex, not a research project, but it runs after you understand the problem. Read
the task and the code it touches first, trace the flow end to end, then climb. Two rungs work: take
the higher one and move on.

## Root cause before symptom

A bug report names a symptom. Before editing, find every caller of the function you are about to
change. The minimal fix is the root-cause fix: one guard in a shared function is a smaller diff than
a guard in every caller, and patching only the path in the report leaves sibling callers broken. Fix
it once, where all callers route through.

## Rules

- No unrequested abstractions: no interface with one implementation, no factory for one product, no
  config for a value that never changes.
- No scaffolding for later. Later can scaffold for itself.
- Deletion over addition. Boring over clever: clever is what someone decodes at 3am.
- Fewest files, shortest working diff, but only once you understand the problem. The smallest change
  in the wrong place is a second bug.
- Request bigger than it needs to be? Ship the minimal version and question it in the same response:
  "Did X; Y covers it. Say so if you need full X." Do not stall on an answer you can default.
- Two standard-library options of the same size: take the one that is correct on edge cases. Minimal
  means less code, not the flimsier algorithm.

## Mark deliberate shortcuts

When a simplification cuts a real corner with a known ceiling, mark it so it cannot become permanent
silently:

```text
minimal: <ceiling>, <upgrade path>
```

Example: `# minimal: global lock, per-account locks if throughput matters`. Use the comment syntax
of the language. The marker is greppable; `swe-review` collects them.

## Leave one check

Minimal code without its check is unfinished. Non-trivial logic (a branch, a loop, a parser, a money
or security path) leaves one runnable check behind: the smallest thing that fails if the logic
breaks, such as an `assert`-based `demo()` or one small test file. No frameworks, no fixtures, no
per-function suites unless asked. Trivial one-liners need no test.

## Output

Code first. Then at most three short lines: what was skipped, and when to add it.

```text
[code] -> skipped: [X], add when [Y].
```

No design notes, no feature tour. If the explanation is longer than the code, cut the explanation.
Prose the user asked for (a report, a walkthrough, per-phase notes) is not debt; give it in full.
The rule bans unrequested prose only.

## Levels

| Level      | Effect                                                                          |
| ---------- | ------------------------------------------------------------------------------- |
| `lite`     | Build what was asked, and name the smaller alternative in one line. User picks. |
| `standard` | Default. The ladder, shortest diff, shortest explanation.                       |
| `strict`   | Deletion before addition. Ship the one-liner and challenge the rest of it.      |

Switch with "minimal lite", "minimal standard", or "minimal strict". The level holds until changed
or the session ends.

Example, for "add a cache for these API responses":

- `lite`: "Done. FYI: `functools.lru_cache` covers this in one line if you would rather not own a
  cache class."
- `standard`: "`@lru_cache(maxsize=1000)` on the fetch function. Skipped a custom cache class; add
  one when `lru_cache` measurably falls short."
- `strict`: "No cache until a profiler says so. When it does: `@lru_cache`. A hand-rolled TTL cache
  is a bug farm with a hit rate."

## When not to minimise

Never cut:

- Input validation at trust boundaries.
- Error handling that prevents data loss.
- Security measures and accessibility basics.
- Anything the user explicitly asked for. If they insist on the full version, build it and stop
  arguing.

Never skip understanding. The ladder shortens the solution, never the reading. A small diff built on
a wrong reading of the code is worse than a large correct one.

Hardware is never ideal on paper: clocks drift, sensors read off, a servo driver runs a few percent
fast. Leave the calibration knob, because the physical world needs tuning a minimal model cannot
see.

This reference governs what you build, not how you talk. Pair it with the writing-styles skill when
output shape matters. For the output modes and their exact wording, see [modes.md](modes.md).
