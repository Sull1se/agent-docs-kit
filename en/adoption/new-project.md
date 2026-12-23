# Adopting the kit in a new project

1. **Confirm the boundaries.** Identify the project scope, maintainers and tools in use. Follow existing requirements for worktrees, commits, pushes, safety and acceptance. The kit imposes no defaults where the project has none.
2. **Choose an entry point.** Small projects can keep usage instructions, constraints and maintenance rules in the README. When you need more structure, choose a [profile](../profiles/README.md) and [templates](../templates/README.md). Follow links from the entry point to the canonical document for each topic as needed.
3. **Explain both maintenance routines.** Run an [Update](../docs/standards/knowledge-lifecycle.md#update) after every task and write only when something substantive changes. An independent [Audit](../docs/standards/audit-and-evolution.md) reviews rules, documents, facts and tools. You can describe both in the existing entry point without installing a skill.
4. **Try the workflow.** Run a query with no lasting impact and make a real change to how the project is used. Confirm the query creates no record and the change resolves conflicts, with the new guidance reachable from the entry point. If work spans phases and carries risk, also check that someone can resume safely from the standalone plan.

Wait until someone needs them before adding tables, directories or automation. For multiple repositories or complex checks, consider the [principle-to-mechanism map](../templates/governance/principle-rule-mechanism-map.md).
