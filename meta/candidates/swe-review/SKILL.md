---
name: swe-review
description: "Use for code review, PR review, verification, browser checks, security, performance, and PR hygiene."
allowed-tools:
  - Bash(playwright-cli:*)
  - Bash(npx playwright:*)
  - Bash(npx --no-install playwright:*)
---

# Review

Pick the review mode that matches the artifact. Read only the reference you need.

- **Branch or diff** → [branch/branch.md](branch/branch.md)
- **Whole repository** → [repo-overengineering/repo-overengineering.md](repo-overengineering/repo-overengineering.md)
- **Strict gate** → [strict/strict.md](strict/strict.md)
- **Combined pass** → [combined/combined.md](combined/combined.md)
- **Adversarial** → [adversarial/adversarial.md](adversarial/adversarial.md)
- **Architecture** → [architecture/architecture.md](architecture/architecture.md)
- **Blast radius** → [blast-radius/blast-radius.md](blast-radius/blast-radius.md)
- **Overengineering** → [overengineering/overengineering.md](overengineering/overengineering.md)
- **Standards and spec** → [standards-and-spec/standards-and-spec.md](standards-and-spec/standards-and-spec.md)
- **Doubt or pre-mortem** → [references/doubt/README.md](references/doubt/README.md)

Default to branch review for a diff or branch, and whole-repo review for a repository. For the doubt
posture, read the doubt reference before the adversarial pass.

## Principles

Read `swe-principles` before the review. The review bar lives in:

- [prove-it-works](../swe-principles/references/principle-prove-it-works.md)
- [fix-root-causes](../swe-principles/references/principle-fix-root-causes.md)
- [boundary-discipline](../swe-principles/references/principle-boundary-discipline.md)
- [type-system-discipline](../swe-principles/references/principle-type-system-discipline.md)
- [minimize-reader-load](../swe-principles/references/principle-minimize-reader-load.md)
- [test-behavior-not-implementation](../swe-principles/references/principle-test-behavior-not-implementation.md)
- [laziness-protocol](../swe-principles/references/principle-laziness-protocol.md)

## References

- [Security](references/security/README.md) — untrusted input, auth, storage, and privacy.
- [Performance](references/performance/README.md) — profiling and bottleneck fixes.
- [Verify claim](references/verify-claim/README.md) — the evidence format for a claim.
- [Make PR easy to review](references/make-pr-easy-to-review/README.md) — tidy history and annotate the diff.
- [Write PR body](references/write-pr-body/README.md) — state the problem, change, and verification.
- [Deslop](references/deslop/README.md) — remove generated slop and clean branch style.
- [Simplify](references/simplify/README.md) — refactor for clarity.

## Requesting review

When you need a review rather than performing one, say what to review (branch, diff, PR, or
repository), the plan or spec, and the verification evidence. Open the PR with a body that states
the problem, the change, and how it was verified.
