# Levels and conformance

This model explains the relationship between Core, Standard, Extension, profiles and local project rules.

## Three levels

| Level | Meaning | Adoption |
|---|---|---|
| Core | The six principles and essential goals such as accuracy, traceability and authorization boundaries | Adopters should meet the design goals. Implementations may vary. |
| Standard | Recommended documentation responsibilities, knowledge lifecycle, progressive loading, evidence practices and audits | Adapt to the project. Explain differences that affect execution in local rules. |
| Extension | Optional mechanisms such as cross-repository governance, automated indexing, checkers, CI and hooks | Adopt as needed and show that the benefits outweigh maintenance costs. |

Projects can use different directories, tools or processes if they can explain how they meet the same Core design goals.

## Normative language

- **MUST** applies only to accuracy, authorization boundaries, sensitive information protection or explicit project adoption requirements. Define the scope clearly.
- **SHOULD** gives a recommended baseline. Projects can simplify it according to risk and scale.
- **MAY** marks an optional practice or implementation choice.
- **MUST NOT** explicitly prohibits an action, such as reporting an unverified result as verified, presenting a suggestion as fact or exceeding authorization.

Use “must” sparingly in templates so that projects can distinguish recommendations from binding rules.

## Role of profiles

A profile suggests a combination of standards and extensions without adding a new level. Projects can choose a primary profile and incorporate parts of others as needed.

## Local project rules

Local rules may refine, adapt or supplement the Standard within higher-priority safety requirements, legal obligations, explicit user restrictions and valid project permissions.

Keep the project’s existing rules for worktrees, branches, commits, pushes, delivery, authorization, acceptance and safety. The kit supplies no missing execution policies. Documentation tasks stay within their own authorization.
