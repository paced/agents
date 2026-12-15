Review a diff for unnecessary complexity. One line per finding: location, what to cut, what replaces
it. The best outcome for the diff is that it gets shorter.

## Format

`L<line>: <tag> <what>. <replacement>.` For a multi-file diff, prefix with the file:
`<file>:L<line>: ...`.

## Tags

- `delete:` dead code, unused flexibility, speculative feature. Replacement: nothing.
- `stdlib:` hand-rolled thing the standard library ships. Name the function.
- `native:` dependency or code doing what the platform already does. Name the feature.
- `yagni:` abstraction with one implementation, config nobody sets, layer with one caller.
- `shrink:` same logic, fewer lines. Show the shorter form.

## Examples

Bad: "This validator class might be more complex than necessary; have you considered whether all
these rules are needed at this stage?"

- `L12-38: stdlib: 27-line validator class. "@" in email, 1 line, real validation is the   confirmation mail.`
- `L4: native: moment.js imported for one format call. Intl.DateTimeFormat, 0 deps.`
- `repo.py:L88: yagni: AbstractRepository with one implementation. Inline it until a second one   exists.`
- `L52-71: delete: retry wrapper around an idempotent local call. Nothing replaces it.`
- `L30-44: shrink: manual loop builds dict. dict(zip(keys, values)), 1 line.`

## Scoring

End with the only metric that matters: `net: -<N> lines possible.` If there is nothing to cut, say
`Nothing to cut.` and stop.

## Boundaries

Scope is over-engineering and complexity only. Correctness bugs, security holes, and performance are
out of scope; send them to a normal review. A single smoke test or `assert`-based self-check is the
minimum bar, not bloat, and is never flagged for deletion. Lists findings, applies no fixes.
