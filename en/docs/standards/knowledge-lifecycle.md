# Routine maintenance and the knowledge lifecycle

## Update

At the end of every task, ask one question as part of wrapping up. Would someone following the current documentation make a mistake, miss a step or have to investigate again?

1. **Assess the impact.** Compare the result with the relevant canonical documents. Stop if nothing changed for the long term. For read-only tasks, point out only necessary differences. Never claim to have synchronized content you could not write.
2. **Update in place.** Replace stale conclusions. Keep conditions of use, current limitations and important operation times. Remove duplicate explanations. Change indexes only when entry points or responsibilities change. Use the table below for unfinished work.
3. **Check the changes.** Verify facts and affected references. Run applicable project checks. Report verification limits or blockers that affect the result.

There is no need to list edited documents each time, generate an update form, write a separate closing report or copy the Git diff. Existing synchronization obligations survive interruptions and rounds with no new information. An independent [Audit](audit-and-evolution.md) reviews the documentation system as a whole.

## Where information belongs

| Information still useful | One place to maintain it | When to remove or replace it |
|---|---|---|
| Current design, behavior, interfaces or limitations | The canonical domain document. Link to stable code and configuration directly. | Replace old text when conclusions change. |
| Constraints that change the next operation | Project or domain execution rules reachable from the operational entry point | Remove after verifying the risk is gone. |
| Goals and progress across phases | One standalone plan | Remove from active navigation when complete and return current facts to canonical documents. |
| Gaps worth tracking | Existing backlog or quality checklist, linked from the plan as needed | Remove from the current list when closure criteria are met. |
| Critical verification and decisions | Original results, necessary explanations or existing records sufficient to support judgment | Follow retention requirements. Avoid overwriting original records that still have value. |

Keep local issues in the subproject and cross-project issues at the shared entry point. Maintain status in one place. Temporary guesses, one-off mistakes and resolved issues with no remaining impact need no entry.

## Tracking open issues

Each entry in the [quality checklist](../../templates/docs/quality.md.template) must have an ID for tracking and references. The project chooses the format. An existing backlog can serve as the checklist. Reuse its issue IDs to avoid duplicate entries.

Describe the issue and impact, next step and closure criteria. Check for missing or duplicate IDs within the list when adding an entry. Include priority, status or evidence links only when they affect sequencing, collaboration or acceptance.

Remove closed items from the active backlog. Write any remaining operational limits back into the canonical document and retain necessary acceptance evidence as required. Empty tables need no maintenance. See [existing projects](../../adoption/existing-project.md#simplify-in-place) for handling established entry points.

## Standalone plans and resuming work

When coordination spans sessions, people, agents or phases, use a [standalone plan](../../templates/records/execution-plan.md.template) for goals, scope, dependencies, acceptance and the next step. Continue using an existing suitable plan. Short tasks need no retrospective plan.

When interrupted, update the same plan with completed and remaining work, valid permissions and restrictions, unresolved stop conditions and a safe point to resume. Verify actual state before resuming. Old progress cannot establish that an operation ran or that permissions remain valid. Remove the active link after completion, cancellation or replacement. Follow project rules for retained material and use Git for the rest.

## Example

The retry limit drops from three to two. If configuration is already authoritative, link to it, explain what happens at the limit and remove the old number. If tests still cover only a single machine, state that limit wherever the result matters. No separate change narrative is needed.
