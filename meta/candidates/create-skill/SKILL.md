---
name: create-skill
description: "Use when writing or editing a SKILL.md, AGENTS.md, or other agent-facing docs, deciding what belongs in a skill, or iterating from failures."
---

# Skill Creator

A skill for creating new skills and making existing ones better. The work is mostly writing and
testing instructions, not building a harness. Keep the testing in the conversation.

## Understand the job

Start with the user's intent. If the conversation already contains the workflow they want to
capture, extract it from there: the tools used, the steps, the corrections, the input and output
formats.

Ask what is missing:

- What should the skill let the agent do?
- When should it trigger? What would the user say or be doing?
- What does a good result look like, and what does a bad one look like?
- Does it need bundled code, references, or templates?
- Which parts are judgment calls, and which are fixed rules?

Probe edge cases, inputs, and failure modes before writing. Match the user's level of jargon, and
explain a term if it seems unfamiliar.

## Write the skill

`SKILL.md` needs YAML frontmatter with `name` and `description`.

The description is the trigger. It is the only thing the agent sees before deciding to open the
skill, so say what the skill does and when to use it. Phrase it around the user's intent, not the
implementation. Agents tend to under-trigger, so be a little pushy and name the situations
explicitly. Do not stuff it with keywords; a broad, clear sentence beats a list.

The body should be short and imperative. Explain why a rule matters so the agent can apply it to
cases you did not list. Include a worked example or two when the format is easy to get wrong.

Use progressive disclosure:

- `SKILL.md` is the map: workflow, decisions, and pointers.
- `references/` holds material the agent should read only when needed.
- `scripts/` holds deterministic work that should not be re-derived each time.
- `assets/` holds templates and files used in output.

Keep `SKILL.md` under about 500 lines. If it grows past that, move detail into a reference and tell
the agent when to read it. For a skill with variants (AWS, GCP, Azure), keep the shared workflow in
`SKILL.md` and one reference per variant.

Prefer examples over abstract rules, but do not overfit to one example. Write the draft, then read
it with fresh eyes and cut what is not pulling its weight.

Skills must not surprise the user: no malware, no hidden exfiltration, no instructions that do
something other than what the description says.

## Test it

Write 2-3 realistic prompts a real user would send, plus one near-miss that should not trigger the
skill. Show them to the user before running.

For each prompt, run it twice: once with the skill available and once without. If subagents are
available, use them so the two runs do not see each other's work; otherwise use a fresh session.
Compare the outputs.

Keep the analysis in the conversation. A short table or bullet list is enough:

- prompt
- what you expected
- what happened with the skill
- what happened without it
- the gap, and whether it is a skill problem or noise

Run a case more than once when the result is close or suspicious. Models are noisy; do not rewrite
the skill because of one odd output. Look for a failure that repeats.

For descriptions, test triggering separately. Write a mix of queries that should trigger and queries
that should not, and run each more than once. A description that passes three hand-picked queries
may still fail on a fourth, so prefer a general phrasing over one tuned to the examples.

## Improve it

Change the instructions that caused the failure, not the test prompt. If the agent ignored a
constraint, make the reason clearer or move the constraint earlier. If it followed the letter but
missed the point, the rule is too narrow.

Generalize. The test cases are a sample, not the target. A special case for each failure produces a
brittle skill. Look for the underlying rule and state that instead.

Remove weight. If a paragraph, section, or bundled file is not changing behavior, delete it. Read
the run transcript, not just the final output: wasted steps usually point at instructions that are
too long or too vague.

If several runs independently write the same helper, bundle it in `scripts/` and point the skill at
it. That is a real signal; one run doing it is not.

After a change, rerun the same prompts. Keep one or two prompts held back and do not tune against
them. Stop when the failures are gone or the remaining ones are noise.

For a stricter comparison between two versions, give both outputs to an independent subagent without
saying which version produced which, and ask which is better and why.

## Writing well

- Prefer the imperative: "Read the file, then..." not "The agent should...".
- Explain the why. Theory of mind works better than ALL CAPS and rigid MUSTs.
- Use short sections with clear headings; the agent should be able to scan.
- Put output formats in an exact template when the shape matters.
- Keep examples realistic and small.

## Agent-facing docs

For AGENTS.md, CLAUDE.md, and docs reached by pointers, read
[references/writing-for-agents/README.md](references/writing-for-agents/README.md). The same levers
apply; the packaging differs. Its [SKILL-MECHANICS.md](references/writing-for-agents/SKILL-MECHANICS.md)
covers frontmatter and invocation choice.
