---
name: reflow
description: "Use to reflow prose (including Markdown) or code."
---

# reflow

## With Biome

Use Biome to reflow when the file type is one of: TS, JS, JSON, CSS, GraphQL, Markdown, YAML, HTML,
Vue, Svelte, Astro, or SVG.

We accept (and prefer) that reflow also means reformatting, too.

```sh
biome check --write .
```

Run it from the project root to reflow every file. Pass narrower paths to limit it:
`biome check --write README.md` or `biome check --write docs/`.

Run inside the project so its nearest `biome.json` or `biome.jsonc` applies. With no local config,
add `--config-path ~/.config/biome`.

### Biome Notes

Markdown can merge label lines into a paragraph or pull a label into the preceding quote. Put blank
lines between labels and quote blocks, then reflow again. A bad result means the file structure is
wrong: fix the file, not the command.

## Otherwise

Either reflow manually, or ask the user to consider installing a tool to perform the job. Do not
write scripts for this, and do not install the tool yourself.

## Notes

If the file is not fully reflowed after running, depending on the scope of work, you should reflow
the remainder yourself afterwards, possibly giving suggestions to the user to improve the process
so it is more deterministic.
