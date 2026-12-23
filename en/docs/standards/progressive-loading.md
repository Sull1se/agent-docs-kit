# Loading agent rules and context progressively

This guidance covers organizing and reading AGENTS files, skills, references, execution plans, scripts and project documentation.

## Goal

Give people and agents only the rules and knowledge needed for the current task while providing complete prerequisites, verification and rollback information before high-impact operations. Leave unrelated material out of the default context and keep all necessary constraints.

## Recommended reading path

```text
Always-on project rules
  → Project index
    → Task routing / skill description
      → Skill body
        → References for the current mode or phase
          → Required scripts, tools and original evidence
```

Adapt this path to each platform’s discovery mechanism while preserving the division of responsibilities.

## Where content belongs

| Location | Content | Design constraints |
|---|---|---|
| AGENTS.md | Always-on authorization, safety, execution and delivery boundaries | Keep it brief. Include only what everyone must know before starting any task. |
| Skill description | Capabilities, triggers and exclusions to prevent incorrect selection | Be precise. Avoid claiming adjacent tasks to increase trigger frequency. |
| Skill body | Goals, mode selection, non-obvious constraints, steps, verification and escalation conditions | Explain when to act, when to stop and what to read next. |
| References | Phase-specific details, compatibility branches, detailed steps and evidence requirements | Say when to read each file. Avoid requiring every reference on every run. |
| Scripts | Deterministic, repetitive and error-prone operations | Validate inputs, expose outputs and explain failures. |
| Execution plan | Task-specific choices, scope, baseline, authorization and acceptance | Make it usable without the planning conversation. Avoid unrelated rules. |

## One canonical skill across agent platforms

When several platforms need to discover the same workflow, use one body and minimal discovery entries.

- Maintain the canonical skill in one place, such as `.agents/skills/<name>/SKILL.md`.
- Other platforms’ entries copy only the `name`, `description` and body path required for discovery.
- Keep steps, references, authorization constraints and maintenance rules exclusively in the canonical body.
- A checker can compare entry names, descriptions and paths to prevent drift in trigger conditions.
- A single platform needs no extra discovery entry. When platforms cannot share a format, use thin adapters while retaining one source for the body.

## Load prerequisites with each phase

Before starting a phase with side effects, make all of the following available together.

- Prerequisites and ways to verify changing facts.
- Inputs, outputs and state changes.
- Critical order and transaction boundaries that must stay intact.
- Pass criteria and observable results.
- How to stop, recover, roll back or escalate after failure.
- Applicable permissions and prohibitions.

Never bury rollback information in a long file that the phase entry point does not reference. Explicitly hand off cross-phase variables, state files, credential references and requirements to reuse the same shell session.

## Reading and length trade-offs

- Reading long documents by heading is fine. Keep complete transactions and safety boundaries intact even when shortening a file.
- Other modules, irrelevant compatibility branches and historical evidence need no default reading.
- Assess whether each passage changes decisions, actions or verification. Avoid fixed word or file counts as measures of quality.
- When a skill’s references keep growing, review responsibilities and reading paths before adding more links.
- A structural pass cannot establish that an agent selects the right skill, reads it correctly and follows the procedure on real requests.

## Errors and recovery

- For simple path, parameter or invocation mistakes, confirm the impact, correct the mistake immediately and retest the original step where applicable. No separate record is needed.
- If the cause or impact is unclear, data safety is involved or repeating the action could duplicate side effects, stop according to local rules and verify state. Check authorization before applying existing recovery measures. Never retry blindly.
- After resolving a failure, write only lasting design conclusions and limits into the relevant architecture or domain document. For unresolved issues that ordinary operations can easily trigger, put detection, avoidance, stopping and recovery steps into execution rules.
- By default, avoid a separate troubleshooting manual. When several entry points share complex recovery steps or local emergency and retention rules require one, keep a dedicated reference accessible directly before the operation. Retain incident records according to local rules.

## Behavioral verification

When maintaining a complex skill, walk through real or representative requests.

1. Does the skill trigger or stay inactive in the right cases?
2. Does the agent read the correct entry point and phase material?
3. Does it respect scope, permissions and prohibitions?
4. Can it recognize unknown conditions and stop?
5. Can it obtain verification evidence and report it accurately?
6. Can work resume safely after failure, interruption or a session change?

Rehearse high-risk behavior only in an isolated environment with explicit authorization. Never present a read-only review as live verification.
