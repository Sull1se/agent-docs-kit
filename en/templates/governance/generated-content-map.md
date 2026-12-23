# <PROJECT_NAME> generated content map

| Target | Authoritative source | Fields or algorithm | Markers | Manual edits allowed | Check behavior | Sync behavior | Regression tests |
|---|---|---|---|---|---|---|---|
| <TARGET_FILE_AND_SECTION> | <SOURCE_FILES> | <FIELDS_OR_LOGIC> | <START_END_MARKERS> | <YES_NO_AND_BOUNDARY> | <READ_ONLY_COMPARISON> | <IDEMPOTENT_UPDATE> | <TEST_LINK> |

## Input snapshots

- Working tree inputs — <WORKTREE_INPUTS>
- Staged inputs — <STAGED_INPUTS>
- Generator version — <TOOL_VERSION>
- Runtime environment — <ENVIRONMENT>

## Failure and recovery

- Missing or ambiguous sources — <STOP_BEHAVIOR>
- Manual changes to generated regions — <DETECTION_AND_REPAIR>
- Interrupted Sync — <RECOVERY>
- Compatibility changes — <MIGRATION>

## Safeguards

- Sensitive fields that must never be generated or written — <SECRETS_AND_PRIVATE_DATA>
- Judgments that must never be generated automatically — <USER_ACCEPTANCE_RISK_DECISIONS>
- Protection level for checkers and tests — <GUARDRAIL_POLICY>
