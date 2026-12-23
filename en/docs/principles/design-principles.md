# Design principles for documentation governance

These principles apply when designing and evolving project documentation, agent rules, skills, evidence management, dedicated checkers and their maintenance workflows.

## Purpose and when to read this document

This document defines design goals. Follow local project rules for routine operations. Read this when adding, removing or substantially changing a governance mechanism, the meaning of a rule or a checker’s criteria, or when conducting a full independent audit.

Apply the six principles together. Never use one to undermine another.

## Six principles

| ID | Principle | Design criteria |
|---|---|---|
| P1 | Long-term continuity | A successor should be able to recover critical knowledge, current authorization boundaries, unfinished work, failures with lasting effects and necessary evidence from the project itself. Avoid dependence on personal memory, chat context or expired temporary paths. |
| P2 | Accuracy and traceability | Distinguish facts, requirements, decisions, inferences, suggestions and verification results. Match evidence to the actual version, scope and limitations. Never report an unknown as a pass. |
| P3 | A single current source of truth | Maintain each fact, rule and current status in one authoritative place. Separate current knowledge from historical evidence. Never present superseded information as current. |
| P4 | Minimum sufficient information | Disclose information as needed and manage the cost of context, records, checks and maintenance. Keep what affects decisions or verification. Avoid overlapping responsibilities, ceremonial checklists and processes with no benefit. |
| P5 | Proportionate safeguards and deterministic checks | Match safeguards, verification and records to real risks and impacts. Reuse tools for stable mechanical checks and leave questions of meaning to agents. Avoid brittle thresholds that substitute for judgment. |
| P6 | Controlled evolution and self-correction | Allow change based on evidence and valid decisions. Review the rules, maintenance methods, checkers, tests and Audit process itself. Never weaken the criteria to hide failures. |

## Limits of the principles

- Design goals do not automatically create procedures, permissions, directories, numbering schemes or approval systems.
- When principles compete, explain the trade-off using the [decision framework](decision-framework.md).
- Projects may implement these goals differently. If a project can demonstrate equivalent results, differences in directories or tools alone do not constitute drift.
- Minimalism must never remove necessary safety boundaries, facts that cannot be inferred, data consistency requirements, critical sequences, stop conditions or recovery methods.
- Automation must never disguise unreliable semantic judgments as deterministic rules.
- Continuity does not justify duplicate status tables, duplicate logs or exhaustive historical summaries.

## Expected outcome

A successor can find current authoritative facts, understand key decisions, confirm task status, locate evidence and its scope, and recognize what remains unverified without routinely loading the full history and every rule.
