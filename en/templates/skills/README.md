# Skill templates and discovery entries

Set up a skill when a workflow recurs across tasks and the platform supports it. With one entry point, you can keep maintenance instructions directly in project rules.

- The [base skill](SKILL.md.template) keeps only required discovery fields and provides conditions, steps and verification by phase.
- [Update](update-project-docs/SKILL.md.template) and [Audit](audit-project-docs/SKILL.md.template) use `docs/documentation.md` relative to the project root. Adjust paths to match the actual maintenance entry point.
- Share one body across platforms, for example `.agents/skills/<SKILL_NAME>/SKILL.md`. Add a [discovery entry](claude-discovery-entry.md.template) only when a platform requires separate discovery. Keep the name, trigger description and actual path consistent.

After installation, try one routine wrap-up and one independent audit to confirm each selects the right entry point. Maintain rules only in the canonical document. Keep workflow steps out of discovery entries.
