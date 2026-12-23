# Independent documentation audits and rule changes

Run an Audit at the user’s request, on the project’s schedule or for a focused review. Reassess the reliability of the documentation system within the agreed scope. An Audit is independent of the [Update at the end of each task](knowledge-lifecycle.md#update). It requires no extra approval process, role or fixed report format.

## Establish scope first

Check the repository, current version, uncommitted changes, applicable rules and read/write permissions. Follow entry points to canonical documents, then work backward from actual files, tools and call sites to find omissions. Check each repository separately and respect the boundaries of each public copy. For read-only work, deliver findings and recommendations. When authorized to make repairs, correct deviations supported by evidence.

## Four areas to check

| Area | How to find issues | How to resolve and verify them |
|---|---|---|
| Rules themselves | Compare always-on rules, domain rules, platform entry points and skills with valid decisions and original constraints. Look for shifts in meaning, conflicts and obsolete processes. | Distinguish justified changes from mistakes. Restore accidentally removed limits, merge duplicate clauses and walk through common tasks and edge cases. |
| Compliance with the rules | Follow task entry points to canonical documents. Check for orphaned files and review indexes, active plans, historical material and responsibilities for reading and writing. | Repair broken links and misplaced content. Confirm the next reader can find conclusions and essential safety conditions when needed. |
| Consistency of facts | Compare text, examples, commands, diagrams and summaries by topic. Verify against source code, configuration, valid decisions or actual results. | Correct stale facts, merge duplicates and separate conflicting claims by version and environment. Recheck every affected reference. State limitations when verification is impossible. |
| Checks and enforcement | Trace rules to checkers, generators, tests, hooks, CI and actual invocations. Work backward to examine the purpose, inputs, skips, false positives and false negatives of each check. | Update rules, tools and call sites together. Run affected positive, negative and edge cases. Look for omissions and redundant work in Audit and Update themselves. |

Check every area present in the project. Small projects can do this manually. If there is no checker, first assess whether automation is worthwhile. Existing maps and search results only help locate material.

## Resolve conflicts

- Project requirements define expected behavior. Source code and configuration show the static implementation. Observed results apply only to the tested environment. When they disagree, preserve the requirement and explain the gap. Never infer permission from current practice or relax a rule to make failures disappear.
- For an isolated error or omission, fix that instance and affected references. If it recurs, investigate templates, generation sources and checks. After repairing a mechanism, review existing instances too.
- Keep the project’s execution agreements. Changes to worktrees, commits, pushes, releases, production gates or business logic require their own justification and permissions. Documentation repairs grant no such authority.
- When conclusions are uncertain, say what remains to verify. Track lasting gaps in the existing authoritative backlog. Follow project requirements for retaining safety and incident records.

## Recheck and report

Follow each repaired entry point again. Retest the scenario that exposed the issue and nearby normal cases. Explain the actual scope, representative findings, repairs, retest results and unresolved issues. Distinguish semantic review, structural checks alone and areas outside coverage. Passing a link check cannot establish factual accuracy.

Usually the task response is enough. Use the [report template](../../templates/records/audit-report.md.template) only when a separate record is needed for retention, handoff or compliance.
