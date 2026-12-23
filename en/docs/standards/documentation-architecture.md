# Documentation architecture and canonical documents

Maintain current conclusions for each topic in one place. Start with existing entry points. When there is little material, a README can provide navigation, rules and facts together. Split content only when readers, timing or maintenance responsibilities differ.

## From task to conclusion

| Location | What to maintain |
|---|---|
| Always-on rules | Constraints, safety boundaries and starting points for every task. Preserve existing requirements for worktrees, commits, pushes and delivery. |
| Index | Organize topics at this level and entry points to the next by task. Explain when to read them. Avoid copying fact tables and progress histories. |
| Canonical domain document | Useful current conclusions, conditions, limitations and essential rationale. Link directly to values defined in code or configuration. |
| Execution rules or skill | Triggers, sequence, verification, stopping and recovery. Load references by phase and avoid a second copy of the facts. |
| Standalone plan | Outstanding goals, dependencies, progress and where to resume. Follow the [knowledge lifecycle](knowledge-lifecycle.md) when complete. |
| Existing backlog or historical material | Keep persistent gaps in the backlog and evidence that needs retention in historical records. Link as needed. |

Readers should be able to reach conclusions from the index and identify the unique purpose of each canonical document. Design notes and operational steps can coexist in one domain and share facts through links. After changing an entry point, follow a real reading path, especially checking limits and recovery conditions that are easy to miss.

## Multi-repository workspaces and nested repositories

When a workspace contains several independent Git repositories, subprojects or nested public copies, clarify these responsibilities.

- **Repository inventory.** A machine-readable manifest can be the authoritative source for repository paths, types and Git boundaries.
- **Workspace index.** Provide navigation, summaries of responsibilities and subproject entry points. Avoid copying every machine-readable field from the manifest.
- **Root rules.** Keep only shared authorization, safety, tooling and documentation rules here.
- **Subproject rules.** Maintain domain facts, specialized procedures, quality gaps and local verification requirements. These rules may be more specific than root rules.
- **Git boundaries.** Identify independent repositories, submodule use, parent ignore rules and the repository where each commit belongs.
- **Public repositories.** They may use their own documentation and release standards. Define participation in shared checks through the manifest and policy. Exempting metadata leaves link targets, secret exposure and Git boundaries in scope.
- **Nested public copies.** Use independent Git history, explicit ignore rules and clear permitted directions for synchronization. Never include private documents or credentials in a public copy.
- **Cross-repository checkers.** Derive scan scope from the manifest and accommodate local differences. Never assume all projects share directories, languages, metadata schemas or test tools.

Link only to subproject entry points from the root index. Keep detailed subproject status local. See [multi-project workspaces](../../profiles/multi-project-workspace.md#recommended-practices) for ownership of quality issues.

## Progressive disclosure

Keep only essential boundaries in always-on rules. Share a single skill body across platforms and add discovery entries as needed. See [loading strategy](progressive-loading.md), [metadata and length](metadata-and-length.md) and [skill templates](../../templates/skills/README.md).
