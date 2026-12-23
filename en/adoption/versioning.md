# Versions and upgrades

Version numbers identify the content of the guidance. Projects can choose when and how far to upgrade based on costs, benefits and risks. Major versions cover breaking changes to Core semantics, Standards or template interfaces. Minor versions add compatible extensions. Patch versions correct wording, links or examples.

## Bilingual directory layout

When updating from the original single-language layout, prefix kit documentation and template source paths with `en/` or `zh-CN/`. For example, the English index template is `en/templates/docs/index.md.template`. Installed paths such as `docs/index.md` and the repository’s `tooling/` commands stay the same.

## Migrating to 3.0.0

The [quality checklist](../templates/docs/quality.md.template) now requires an ID in the first column. Keep existing IDs and assign IDs to entries that lack them in the current list. You do not need to rewrite archives or create a list just for this change.

If you use a template substitution script, supply an issue identifier for the new `ISSUE_ID` field. Update tools and tests that read columns by position. Check that ID, issue and impact, next step, and closure criteria map to the correct columns and that old references still locate the original issues.

## Migrating to 2.0.0

This release changes maintenance responsibilities and template interfaces. Identify what you actually use and migrate as needed. You can keep your directory structure and history.

| Previous practice | Migration target | What to verify |
|---|---|---|
| A form, receipt and archive for every update | Use [Update](../docs/standards/knowledge-lifecycle.md#update) for lasting changes and Git for ordinary edits | Tasks with no changes can end immediately. Keep required acceptance and incident evidence. |
| Work packages and parallel progress trackers | Use [one standalone plan](../templates/records/execution-plan.md.template) for active work | You can recover goals, blockers, stop conditions, pending acceptance checks and the next step. |
| Mandatory verification status, evidence source and last updated fields in canonical documents in either language | Keep unique conclusions, limits and critical operation times. Remove redundant fields. | Update consumers, templates, generators, checkers and tests together. Retain historical records as required. |
| Routine troubleshooting manuals and fault logs | [Respond according to impact](../docs/standards/progressive-loading.md#errors-and-recovery) and load essential steps with the operation | Teams can still stop, recover and retest after actual failures. |
| Audits limited to governance mechanisms | Use an [independent Audit](../docs/standards/audit-and-evolution.md) to review rules, how documents apply them, facts and checks | Fix individual cases and underlying mechanisms when authorized. Confirm limitations and gaps in coverage. |
| Fixed adoption matrices, metadata maps and duplicate skill templates | Explain differences that affect execution at the existing entry point. Use [basic templates](../templates/README.md) as needed. | Platform discovery and actual invocation still work. |

If you use substitution scripts, recheck field names against your chosen templates. Fields for decisions, archives, generated content maps and checker regression tests have changed or been simplified. Historical records can keep their original format.

Projects using a separate path for lightweight rules can keep it. The current index template links to `docs/documentation.md`. During initialization, write either the lightweight or full version there. In existing projects, adjust links to match actual paths.

Keep the project’s execution, Git, safety and delivery agreements intact. After migration, run a representative Update, then an Audit if authorized. To roll back, restore rules, templates and tools together. Preserve valid domain conclusions and unfinished work from the migration.
