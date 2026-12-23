# Checker and regression test matrix

| Rule | Purpose | Input scope | Positive case | Negative case | Edge case or skip | Severity | Standard | Test location | Entry point or trigger |
|---|---|---|---|---|---|---|---|---|---|
| <RULE> | <PURPOSE> | <INPUT> | <VALID_CASE> | <INVALID_CASE> | <EDGE_CASE> | <SEVERITY> | <STANDARD_LINK> | <TEST_LINK> | <RUN_TRIGGER> |

## Checker review questions

- Are the criteria stable, explicit and repeatable?
- Does the check inspect the working tree, staging area or commit snapshot?
- How does it handle ignored files, symlinks, case and cross-platform paths?
- Does it report missing tools, corrupt inputs and parsing failures explicitly?
- Does it skip silently or treat UNKNOWN as PASS?
- Do positive and negative cases cover boundaries and regressions?
- Do tests actually invoke the checker, or do they only match error text?
- What triggers each regression suite (manual run, commit hook, CI or another entry point)? For manual runs, who runs it after which changes?
- When a rule changes, do the standard, implementation, tests and callers change together?
