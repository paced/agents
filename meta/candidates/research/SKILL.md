---
name: research
description: "Use when a topic needs research from primary sources, captured as a Markdown file in the repo."
---

# Research

Research at the level the question needs. A quick lookup is not a literature review, and a deep
question is not a search snippet.

## Pick the level

- **Lookup**: one fact, one version, one API. Use `swe-context7` or `lookwish`, check the
  primary source, and answer with a citation.
- **Comparison**: two or three options. Read the official docs for each and compare them on the
  criteria that actually matter.
- **Investigation**: an unfamiliar topic or a contested claim. Build a small source map, read the
  primary sources, and separate what is known from what is inferred.
- **Deep research**: a broad question with many branches. Split the question, fan out subagents, and
  synthesize their findings.

## Primary sources first

Official docs, source code, specs, first-party APIs, release notes, and issue trackers. A secondary
blog post is a pointer to a primary source, not a source. If you cannot reach the primary source,
say so and lower the confidence. For a docs-first implementation check, use the
[source-driven reference](references/source-driven/README.md).

## Use subagents

For deep research, give each subagent one branch, a precise question, and a required output shape.
Each returns findings with citations and a confidence label. Keep the main thread for synthesis. Do
not fan the same question out to many agents; split the question instead.

## Capture the findings

Write one Markdown file in the repo, following its existing notes convention. If there is none, use
`docs/research/YYYY-MM-DD-<slug>.md`. Include:

- the question
- the short answer
- the evidence, with a link for each claim
- what is uncertain or disputed
- what to read next

Cite the source that owns each claim. Do not cite a summary of a summary.
