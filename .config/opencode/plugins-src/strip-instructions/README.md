# strip-instructions

Global OpenCode plugin that removes parts of the assembled system prompt, per agent, right before
the model call. It hooks `session.hook("context")`, so it affects only the outgoing request.

## Configure

```jsonc title="~/.config/opencode/opencode.jsonc"
"plugins": [
  {
    "package": "./plugins-src/strip-instructions",
    "options": {
      "agents": {
        "test": {
          "drop": { "sources": ["core/date"], "parts": ["# Your Model"] }
        },
        "plan": { "drop": { "system": true } },
        "general": { "keep": { "sources": ["core/agent"] } },
        "compact": { "keep": { "nothing": true } }
      }
    }
  }
]
```

`agents["*"]` sets a fallback between named agents and `default`. A missing rule leaves the agent
untouched.

An object rule takes exactly one of `drop` or `keep`.

## Rules

- `"drop": { "sources": ["core/date"] }`: strip these sources.
- `"drop": { "parts": ["# Your Model"] }`: remove whole prompt parts by leading text.
- `"drop": { "tools": ["browser_*"] }`: remove matching tool definitions.
- `"drop": { "skills": ["browser"] }`: remove matching skills from the skills list.
- `"drop": { "system": true }`: strip every instruction source; the persona stays.
- `"drop": { "nothing": true }`: no-op.
- `"keep": { "sources": ["core/agent"] }`: allowlist; strip every other source.
- `"keep": { "system": true }`: keep only instruction-source parts and drop the other parts.
- `"keep": { "nothing": true }`: replace the whole system prompt, persona included.

Within `drop`, `sources`, `parts`, and `system` combine additively. `nothing` wins over the other
keys.

## Source keys

Reported per request in `metadata.experimental.instructions`. Observed on v2.4.3:

- `core/codemode`: the Code Mode tool catalog
- `core/skill-guidance`: skills list
- `core/instructions`: `AGENTS.md` / instruction files
- `core/date`, `core/environment`

Other builds may also emit `core/agent`, `core/cwd-instructions`, `core/codemode-agents`,
`core/reference-guidance`, `core/mcp-guidance`, and more. An unmatched pattern logs one warning to
the server log.

Some prompt parts (for example `# Your Model`) carry no source key; target them with `dropParts`.

## Files

- `index.ts`: plugin entry and options wiring.
- `src/rules.ts`: rule parsing and key selection.
- `src/prompt.ts`: locating and removing sources in a prompt part.
- `src/apply.ts`: the `context` hook logic.
- `tests/`: vitest suites for each module.

## Notes

- A source is removed only when its exact text is found in the prompt part, so a change to
  OpenCode's prompt shape degrades to a no-op.
- Removing a part leaves one blank line between the remaining sections.
- `"everything"` empties `event.system` for that agent and therefore also drops the agent's own
  system prompt.
- `opencode.jsonc` reloads live. Changes to the plugin's TypeScript may need a
  `opencode service restart`.

## Development

```sh
pnpm test    # vitest
pnpm types   # tsc --noEmit
pnpm check   # biome check
```
