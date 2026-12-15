---
name: docs
description: "Use for technical documentation, code repositories/sources, code library help, APIdoc, and so on, with Context7."
---

# docs

The Context7 CLI fetches up-to-date library documentation and code examples.

## Quick Reference

```bash
ctx7 search <query>                   # Search all libraries in one step
ctx7 library <name> <query>           # Step 1: resolve library ID
ctx7 docs <libraryId> <query>         # Step 2: fetch docs
```

## Authentication

Do not attempt to login or use `setup` nor `whoami`. `ctx7` works without authentication. Do short
sleeps for any rate limits encountered.

## Help

- Library IDs require a `/` prefix; `/reactjs/react.dev` not `reactjs/react.dev`.
- Always run `ctx7 library` first; `ctx7 docs react "hooks"` will fail without a valid ID.

## Detailed Documentation

`ctx7` has a 2-step workflow: resolve the library name to get its ID, then query docs using it.

## Step 1: Resolve a Library

```bash
ctx7 library react "How to clean up useEffect with async operations"
ctx7 library nextjs "How to set up app router with a proxy"
ctx7 library prisma "How to define one-to-many relations with cascade delete"
```

Always pass a `query` argument; it is required and directly affects result ranking. Use the user's
intent to form the query, which helps disambiguate when multiple libraries share a similar name. Do
not include any sensitive or confidential information such as API keys, passwords, credentials,
personal data, or proprietary code in your query.

### Result fields

Each result includes:

- **Library ID**: Context7-compatible identifier (format: `/org/project`)
- **Name**: Library or package name
- **Description**: Short summary
- **Code Snippets**: Number of available code examples
- **Source Reputation**: Authority indicator (High, Medium, Low, or Unknown)
- **Benchmark Score**: Quality indicator (100 is the highest score)
- **Versions**: Indexed versions, if any. When the user's project or query names a version, pass it
  with `--tag` (e.g. `--tag 15.4.3`, or `--tag ^15.4.3` as written in `package.json`), even when it
  is not listed: Context7 serves the indexed version that covers it.

### Selection process

1. Analyze the query to understand what library/package the user is looking for
2. Select the most relevant match based on:
   - Name similarity to the query (exact matches prioritized)
   - Description relevance to the query's intent
   - Documentation coverage (prioritize libraries with higher Code Snippet counts)
   - Source reputation (consider libraries with High or Medium reputation more authoritative)
   - Benchmark score (higher is better, 100 is the maximum)
3. If multiple good matches exist, acknowledge this but proceed with the most relevant one
4. If no good matches exist, clearly state this and suggest query refinements
5. For ambiguous queries, request clarification before proceeding with a best-guess match

Do not call `ctx7 library` more than 3 times per question. If you cannot find what you need after 3
calls, use the best result you have.

### Versions

If the user's project or question names a version, pass it with `--tag`:

```bash
# General (latest indexed)
ctx7 docs /vercel/next.js "How to set up app router"

# Version-specific
ctx7 docs /vercel/next.js "How to set up app router" --tag 16.2.9
```

The available versions are listed in the `ctx7 library` output. Pass the exact version if the user
specified even when it is not listed: Context7 serves the indexed version that covers it.

```bash
# Output as JSON for scripting
ctx7 library react "How to use hooks for state management" --json | jq '.[0].id'
```

## Step 2: Query Documentation

Retrieves up-to-date documentation and code examples for the resolved library.

You must call `ctx7 library` first to obtain the exact Context7-compatible library ID required to
use this command, UNLESS the user explicitly provides a library ID in the format `/org/project` or
`/org/project/version`.

```bash
ctx7 docs /reactjs/react.dev "How to clean up useEffect with async operations"
ctx7 docs /vercel/next.js "How to add an authentication proxy to app router"
ctx7 docs /prisma/prisma "How to define one-to-many relations with cascade delete"
```

Do not call `ctx7 docs` more than 3 times per question. If you cannot find what you need after 3
calls, use the best information you have.

### Writing good queries

The query directly affects the quality of results. Be specific and include relevant details, but
keep each query to one topic. If the question spans multiple distinct concepts, run a separate
`ctx7 docs` command per concept instead of combining them, unless the question is about how the
concepts interact. Do not include any sensitive or confidential information such as API keys,
passwords, credentials, personal data, or proprietary code in your query.

| Quality         | Example                                                    |
| --------------- | ---------------------------------------------------------- |
| Good            | `"How to set up authentication with JWT in Express.js"`    |
| Good            | `"React useEffect cleanup function with async operations"` |
| Bad (too vague) | `"auth"`                                                   |
| Bad (too vague) | `"hooks"`                                                  |
| Bad (too broad) | `"routing and auth and caching in Next.js"`                |

Describe what to look up in the library's documentation in the query when possible; vague one-word
queries return generic results, and multi-topic queries dilute ranking and return shallow results
for each topic.

The output contains two types of content: **code snippets** (titled, with language-tagged blocks)
and **info snippets** (prose explanations with breadcrumb context).

```bash
# Rank code examples in the language you write in first
ctx7 docs /websites/twilio "How to send an SMS" --language Ruby

# Pipe to other tools. Output is clean when not in a TTY (no spinners or colors)
ctx7 docs /reactjs/react.dev "How to use hooks for state management" | head -50
ctx7 docs /vercel/next.js "How to add a proxy for route protection" | grep -A5 "proxy"
```

## Search All Libraries

Searches the documentation of all libraries in one step. Context7 picks the libraries, so no library
ID is needed.

```bash
ctx7 search "How to stream an OpenAI response from a Next.js route"
ctx7 search "How to validate a request body with a schema"
```

Do not include any sensitive or confidential information such as API keys, passwords, credentials,
personal data, or proprietary code in your query.

If the library, version, or language is known, add them to narrow the results:

```bash
# Search specific libraries — a name or a library ID, repeat for up to four
ctx7 search "How to stream a response" --library Next.js --library /openai/openai-node

# Search a specific version
ctx7 search "How to cache a server function" --library Next.js --library-version 15.4.0

# Prefer results in the language you write in
ctx7 search "How to send an SMS" --library Twilio --language Ruby

# Output as structured JSON
ctx7 search "How to use hooks for state management" --library React --json
```
