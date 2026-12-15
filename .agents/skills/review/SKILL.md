---
name: review
description: "Use for code review, PR review, verification, browser checks, security, performance, and PR hygiene."
allowed-tools:
  - Bash(playwright-cli:*)
  - Bash(npx playwright:*)
  - Bash(npx --no-install playwright:*)
---

# review

This is a placeholder document; there is no process for review.

## Web UI changes

If the change touches a web UI, load Playwright before touching a browser. The reference explains
browser automation, session handling, and the CLI:

- [Playwright](references/playwright/README.md)
