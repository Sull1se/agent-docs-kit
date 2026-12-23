# CI, Git hooks and commit gates

This guide is an optional Extension.

## When to use a gate

Commit gates work well for fast, deterministic checks with few false positives and direct relevance to the proposed commit. Keep full audits that take time, depend on external environments or require semantic judgment out of the default per-commit hook.

## Suggested layers

| When | Suitable checks |
|---|---|
| Editing | Formatting, spelling, local links and front matter hints |
| Staging | Links, metadata, sensitive content and structure in the staged snapshot |
| Committing | Fast, stable, necessary gates |
| CI | Full documentation checks, tests and validation across directories or repositories |
| Independent Audit | Rule coverage, mechanism design, semantic consistency and review of the tools themselves |

## Questions to settle

- Does the check inspect a working tree or staged snapshot?
- How does it handle ignored, untracked and generated files?
- What happens when tools are missing, the network is unavailable or parsing fails?
- Are explicit skips allowed and traceable?
- How do local gate responsibilities differ from CI?
- How will you verify the hook actually runs beyond checking for its configuration file?

## Avoid false assurance

- A hook file alone cannot prove Git has enabled it.
- A local PASS cannot establish success in CI or production.
- CI success covers only checks that ran.
- Never remove tests, weaken assertions or narrow inputs to eliminate failures.
- Gate failures should help maintainers locate the problem in addition to returning a nonzero exit code.

## Reusing results

Tie results to the actual snapshot (such as a commit SHA or Git tree), scope, check set and identities of tools, configurations and environments that affect the outcome. Reuse results only when those inputs match, all required checks ran and the results are traceable. Rerun affected checks when the working tree or staged snapshot, rules, tools, configuration or scope change. Never describe partial checks, SKIPPED, UNKNOWN or NOT_COMPLETED as a full pass.

For example, if a commit hook already checked the same staged snapshot in full, a manual repeat is usually unnecessary. You can rerun failures or fill gaps separately and report actual coverage. Report CI checks of a merged snapshot or different environment separately for the actual target.

Before consolidating duplicate calls, trace what each invocation checks and how it determines failure. A regression test may verify only that a checker starts and finds input, allowing errors in the documents. Try a valid sample and one with a broken link. Confirm the retained entry point passes the first and fails the second. If the broken link still passes the test, keep the formal link check.

## Before adoption

Identify real problems and positive and negative examples. Estimate false positives, execution time, maintenance effort and bypass risk. When benefits are unclear, a documented process or manual review may suffice.
