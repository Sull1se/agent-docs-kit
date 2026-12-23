# Multi-project workspaces

Use this profile when a workspace manages multiple independent repositories, subprojects or technology stacks with shared rules and cross-project tasks.

## Recommended practices

**Core**

- Separate responsibilities between workspace and subproject rules.
- Give each subproject its own current facts and quality status.
- Identify an authoritative source for shared knowledge.
- Let agents locate subprojects from the workspace entry point without chat history.
- Check Git status separately for the root and each subproject.

**Standard**

- Keep only shared always-on rules, authorization boundaries and navigation in the root `AGENTS.md`.
- List subprojects and shared governance entry points in the root `docs/index.md`.
- Where a machine-readable inventory exists, use its manifest as the authority for repository paths, types and Git boundaries. Use the index for navigation only.
- Each subproject with its own lifecycle maintains an index, canonical documents and any necessary quality checklist.
- Subprojects may vary in documentation structure, metadata schemas and tooling while following shared Core principles.
- Run Update for affected repositories after every task. Coordinate cross-repository work with one standalone plan. Retain specialized project plans and acceptance requirements, linking directly to each project’s progress.
- When shared rules change, identify affected subprojects and their adoption status.
- Distinguish check coverage and documentation policies for internal and public repositories.
- Subprojects can track quality issues independently. Standardize management only when cross-project collaboration requires it.

**Optional extensions**

- Cross-repository documentation checkers.
- Tools to verify Git status and structure across repositories.
- Cross-repository Audits comparing shared rules, local facts, indexes and actual check invocations.
- Generated subproject indexes or status summaries.
- Subproject initialization templates and automated onboarding.

## Important boundaries

- Use the root index for navigation. Keep detailed status in each subproject.
- The manifest supplies paths and types to machines. The index guides readers without maintaining a competing path inventory.
- Keep subproject-specific facts out of shared requirements.
- When subprojects commit independently, maintain root registration files and subproject files in their respective repositories.
- Preserve subproject autonomy within the workspace, including local tools, tests and release procedures.
- Subprojects can add other profiles according to operational risk.
- Global checkers should accommodate different scripting languages, directories and metadata formats.
- Even when excluded from internal documentation scans, public repositories need explicit rules for links, synchronization and secret protection.
- Nested public repositories should have independent Git history, ignore rules and commit boundaries to prevent private changes from entering public copies.

## Suggested acceptance checks

- Every managed subproject is reachable from the root entry point.
- The manifest matches actual Git roots, types and index entries.
- Root and subproject rules have no hidden conflicts.
- Cross-repository checks can explain coverage and omissions.
- Subprojects can recover current facts and status when working independently.
- Parallel work leaves other projects’ files and Git state intact unless intentionally changed.
- Synchronization, inspection and release boundaries between public and internal repositories are traceable.
