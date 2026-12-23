# Designing documentation checkers

This Extension covers automated checks for structure, metadata, links, indexes, status, evidence and rule mappings.

## What to automate

Limit checkers to stable, mechanically decidable conditions with clear input boundaries. Keep factual judgment, design trade-offs, authorization review, relevance of evidence and verification of actual behavior separate.

Group checks by purpose.

| Group | Examples of mechanical checks | What usually requires judgment |
|---|---|---|
| Scope and inventory | Official documentation directories, unregistered files, ignore rules | Whether a file belongs in official documentation |
| Metadata | Required fields, date formats, enumerated values, duplicate keys | Whether values are accurate and useful |
| Links | Local paths, anchors, case, broken links | Whether the target fulfills the intended role |
| Indexes | Local registration, reachable entry points, duplicate IDs | Clarity and appropriate size |
| Lifecycle | Archived plan status, stale active flags | Whether actual closure criteria are met |
| Quality checklists | Table structure, missing IDs, duplicate IDs within one list | Whether a gap merits an entry and whether closure criteria suffice |
| Skills | Front matter, naming, reference targets | Precise descriptions and executable instructions |
| Rule mappings | Existence of referenced items | Whether mechanisms adequately implement principles |
| Length | Unusual length, repeated summaries | Whether to split, move or preserve full context |

## Designing rules

Existing rules, tests and callers should provide the following information without a separate registry.

- Purpose, scope and severity. Assign check IDs as needed.
- Input sources, decision criteria, ignore rules and exemptions.
- Output for success, failure, warnings and indeterminate results.
- Positive, negative and edge cases.
- Corresponding standard and responsible maintainer.
- Migration procedure when the rule changes.

## Reporting results

- Use errors for clear violations of stable requirements.
- Use warnings when judgment is needed or false positives are possible.
- Explain every skip. Never silently count one as a pass.
- Report unreadable or indeterminate input as UNKNOWN or ERROR. Never default to PASS.
- State coverage and which groups did not run.
- A passing checker cannot establish overall conformance with documentation governance.

## Implementation advice

Reuse the project’s languages, test frameworks and formatters first. Avoid a second runtime solely for uniformity across projects. Cross-repository checks should support different directories and metadata formats through configuration or adapters.

Add an automated rule only when manual checks are frequent, criteria are stable, false positives are manageable and long-term costs are reasonable.

## Checking this kit

Run these commands at the repository root with Node.js 22 or later. They require no third-party packages.

```powershell
node tooling/check-kit.test.mjs
node tooling/check-kit.mjs
node tooling/rehearse-blank-project.mjs
```

- `check-kit.test.mjs` runs command-line regressions in isolated directories. Cases include valid links, duplicate headings, path traversal, references between templates, masking by similarly named kit files, placeholders, encoding, code fences, invalid arguments and empty scans. It also checks language boundaries, the English landing page, matching document paths and template fields.
- `check-kit.mjs` scans the current directory by default. Use `--root` to select another directory and `--no-templates` to skip `.md.template` files. It checks inline Markdown links, heading anchors and unresolved fields in ordinary documents. It resolves template links against their installed paths. Invalid arguments or a scan with no documents cause failure.
- `rehearse-blank-project.mjs` creates isolated projects for each language using lightweight rules and full rules with both maintenance skills. It substitutes template fields, checks links and anchors, looks for retired routine fields and cleans up rehearsal directories under `scratch/`.

Link parsing covers only the Markdown subset used in this kit. These checks never visit external URLs. Verify project facts, tool behavior and actual permissions independently.
