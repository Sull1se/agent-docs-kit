# Evidence and verification boundaries

## Start with the claim

Reuse existing material for routine maintenance. Add the minimum evidence needed when missing information affects judgment, handoff or acceptance, or when retention rules require it. Each update need not have its own evidence directory, screenshots or report.

| Question | Check first | What this cannot establish |
|---|---|---|
| Which files or rules changed? | Git diffs and history | User authorization or deployment |
| What are the design goals and current static behavior? | Valid decisions, code, configuration and test definitions | Whether a particular run succeeded |
| Did a specific item pass verification? | Tests, builds, logs or acceptance results for the relevant version and environment | Success on other versions, devices or production environments |
| What did the user actually confirm? | The exact item and scope the user described | Agent retesting or success across all features |

Distinguish unknown, skipped, failed, unexecuted and incomplete work. Partial success supports only a partial conclusion. State the limits of inferences and keep plans separate from results.

## Critical results

When a result affects later decisions, give the version, environment, actual outcome and coverage gaps near the conclusion. Include the operation time when it matters. For review of original material, link to existing tests, CI or controlled records first. Use a [verification report](../../templates/records/verification.md.template) only if those sources are insufficient.

Follow existing safeguards and retention rules for migrations, backup restoration, signed releases, device upgrades, production operations and incident response. For example, a successful build cannot establish that an upgrade preserved old data. Verify the actual target and acceptance results at each stage. See [high-risk projects](../../profiles/high-risk-software.md).

Never put secrets, credentials, sensitive personal data or unredacted output in documentation. Preserve the original meaning of retained historical evidence. Explain which record supersedes which when correcting it.
