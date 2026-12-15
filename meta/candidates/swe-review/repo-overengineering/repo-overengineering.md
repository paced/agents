Same tags and format as [`overengineering.md`](../overengineering/overengineering.md), run over the
whole tree instead of a diff. Rank findings with the biggest cut first.

## Tags

- `delete:` dead code, unused flexibility, speculative feature. Replacement: nothing.
- `stdlib:` hand-rolled thing the standard library ships. Name the function.
- `native:` dependency or code doing what the platform already does. Name the feature.
- `yagni:` abstraction with one implementation, config nobody sets, layer with one caller.
- `shrink:` same logic, fewer lines. Show the shorter form.

## Hunt

Dependencies the standard library or platform already ships, single-implementation interfaces,
factories with one product, wrappers that only delegate, files exporting one thing, dead flags and
config, hand-rolled standard library.

## Output

One line per finding, ranked: `<tag> <what to cut>. <replacement>. [path]`. End with
`net: -<N> lines, -<M> deps possible.` Nothing to cut: `Nothing to cut.`

## Boundaries

Scope is over-engineering and complexity only. Correctness bugs, security holes, and performance are
out of scope; send them to a normal review. Lists findings, applies nothing.
