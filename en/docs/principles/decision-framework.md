# Resolving conflicts between principles

Use this framework when designing or revising documentation systems, agent rules, maintenance workflows, checkers and governance mechanisms.

## Decision priorities

First respect safety requirements, higher-priority instructions, explicit user constraints, applicable law and valid project authorization. The kit cannot override these boundaries.

Within those limits, apply these priorities in order.

1. Keep facts accurate and conclusions traceable. Avoid incorrect permissions or status claims.
2. Make critical knowledge, current status and necessary evidence recoverable by a successor.
3. Give each kind of fact one authoritative home and distinguish current knowledge from historical evidence.
4. Among reliable options that meet the first three priorities, choose the one with the lowest maintenance cost.
5. Add procedures, tools and gates only for real risks, repeated errors or clear maintenance benefits.

## Recording decisions

Explain the basis, impact and migration path for significant changes in the affected rules or change notes. Write a separate record only when a lasting decision needs an independent reference. Use Git for routine reversible changes.

## Assessing differences

| Type | How to recognize it | Response |
|---|---|---|
| Confirmed drift | Evidence shows the implementation violates a requirement still in force | Correct it within your authority and retain the basis and verification results |
| Justified evolution | An applicable decision or evidence of authorized implementation supports the change, with no higher-priority conflict | Check against the new rule and record what it supersedes |
| Design gap | An important goal lacks adequate rules or mechanisms | Weigh risk and cost before deciding whether to address it |
| Unknown or unverified | Sources, scope or historical decisions are unclear | Preserve uncertainty and withhold a violation finding |
| Overengineering | Costs outweigh demonstrable benefits or processes overlap | Propose a simpler approach while keeping safeguards in place |
| Conflicting mechanisms | Rules or tools give different answers for the same case | Identify the authoritative rule and repair the invocation chain |

A missing approval record does not prove approval was never granted. Git history can establish when files changed. It cannot establish user approval on its own.

## Exceptions

When a local difference affects use, explain the reason, boundaries and review trigger beside the original rule.

An exception grants no authority to bypass safety requirements or higher-priority rules.
