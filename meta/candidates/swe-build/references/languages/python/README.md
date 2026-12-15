# Python

## Language server

`pyright-langserver`. Ensure Pyright is installed. If it is not available, stop immediately, and
tell the user.

BasedPyright is the alternative: `basedpyright-langserver`.

## Checks

Prefer the project's environment, then run:

```sh
pyright
uv run pytest
```

Use plain `pytest` when the project has no `uv` environment. Pyright reports type errors; `pytest`
covers behavior.
