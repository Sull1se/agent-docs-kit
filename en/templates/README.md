# Template library

Small projects can describe current usage, limits and both maintenance routines in the README. For existing projects, start with the [adoption guide](../adoption/existing-project.md) and keep existing paths and execution agreements.

## When you need separate documents

| Starting template | Install as | Purpose |
|---|---|---|
| [Always-on rules](project/AGENTS.md.template) | `AGENTS.md` | Project scope, existing safety and execution requirements, entry points |
| [Index](docs/index.md.template) | `docs/index.md` | Navigation by task |
| [Project guide](docs/project-guide.md.template) | `docs/project-guide.md` | Current conclusions and usage limits |
| [Lightweight rules](docs/documentation-lite.md.template) or [full rules](docs/documentation.md.template) | `docs/documentation.md` | **Choose one.** Both provide Update and Audit anchors. |

After copying, replace fields in the form `<PLACEHOLDER>` and remove irrelevant sections. Each field starts with an uppercase English letter followed only by uppercase letters, digits or underscores. Check target paths, anchors and each document’s distinct purpose. Embed or rename rules as needed and update links accordingly. Try the entry points with one task that changes nothing and another that requires a factual correction.

## Additional templates for specific needs

- Use one [standalone plan](records/execution-plan.md.template) when a task genuinely needs a handoff.
- Use the [base skill, discovery entry and two maintenance skills](skills/README.md) on supported platforms.
- For persistent gaps or historical material, choose the [quality checklist](docs/quality.md.template) or [archive index](docs/archive-index.md.template). Install the latter at `docs/archive/index.md`.
- Use [decision](records/decision.md.template), [verification](records/verification.md.template) or [audit](records/audit-report.md.template) records for separate retention. Existing documents and task responses usually suffice.
- Complex projects can draw on [governance principles](docs/documentation-principles.md.template), the [principle-to-mechanism map](governance/principle-rule-mechanism-map.md), the [generated content map](governance/generated-content-map.md) and the [checker regression matrix](governance/checker-test-matrix.md). Skip extra tables when existing tools or rules already explain the relationships.
