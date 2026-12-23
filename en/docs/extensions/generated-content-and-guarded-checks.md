# Source-driven documentation generation and protected checks

This optional Extension applies to projects that generate stable documentation fragments from code, configuration or document metadata and check consistency in the working tree or staging area.

## When it pays off

Consider this extension when the following apply.

- A fact needs to appear in documentation and manual copies easily go stale.
- Configuration, versions, dependencies, schemas or indexes can be extracted reliably from one authoritative source.
- The project already has a suitable scripting language and test environment.
- Inconsistency affects release, handoff or maintenance decisions.

For a few rarely changing facts, manual maintenance and periodic review are usually simpler.

## Boundaries of generated content

Good candidates include the following.

- Documentation and archive indexes.
- Static configuration snapshots extracted from build scripts, version catalogs or database schemas.
- Tables of contents, tables and navigation derived from explicit registries.

Keep the following out of automatic generation.

- Root cause judgments, risk acceptance decisions and user authorization.
- Manual user acceptance conclusions.
- Runtime behavior, production state or performance results that source code alone cannot establish.
- Passing results for tests never run.

Identify the source, destination file and maintenance method for each generated region. Keep manual explanations, design rationale and verification conclusions outside it.

## Recommended execution model

```text
Authoritative source
  → Deterministic extractor
    → Generated region with boundary markers
      → Check (read-only comparison)
        → Sync (explicit update)
          → Check -Staged (inspect the proposed commit snapshot)
```

- **Check** should be read-only, with no automatic repairs or file rewrites.
- Only **Sync** may update generated regions. It should be repeatable and idempotent.
- **Check -Staged** should read the Git staging snapshot. Never substitute working tree files for proposed commit contents.
- The generator should stop on missing sources, duplicate matches or ambiguous parsing. Never guess or fabricate values.
- Preserve manual text outside generated regions.

## Testing and safeguards

- Use isolated fixtures for normal input, missing or duplicate input, format changes, path traversal and drift in generated regions.
- Keep secrets, private configuration, real user data and large build artifacts out of fixtures.
- Test staged and working tree snapshots separately.
- Define the entry point and triggers for each regression suite, whether manual, hook-driven or run in CI. For manual suites, record which changes require a run and who is responsible.
- Run relevant regressions when checkers, generators, hooks, regression scripts or their callers change. Every commit need not run every suite.
- When a hook relies on a checker, verify that the hook runs, failures block commits and documentation-only and code paths behave as expected.
- Treat checking tools as highly protected assets. Never remove assertions or relax criteria to pass the current commit.

## Metadata and generated fields

Document these boundaries in the generator or its operating instructions first. For many targets, consider the [generated content map](../../templates/governance/generated-content-map.md).

- Source files and fields.
- Parsing logic.
- Generation targets and markers.
- Whether manual editing is permitted.
- Exact behavior of Check, Sync and staged checks.
- Regression test locations and failure handling.

## Controlling cost

- Prefer existing languages and test frameworks. Avoid introducing a second runtime solely for consistency across projects.
- Automate reliable, repeatable mechanical checks before considering hooks and CI.
- Run a check on every commit only when speed, false positives and maintenance costs are acceptable.
- Generators, CI and local commit hooks are optional for each project.
