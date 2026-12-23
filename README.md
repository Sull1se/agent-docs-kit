[简体中文](zh-CN/README.md)

# Agent Docs Kit

**3.0.0** · A guide to maintaining project documentation for people and agents. Start at the project entry point to find the current guidance and constraints for your task. When you finish, update only what the next person or agent will need.

## Start here

| When | What to do |
|---|---|
| Starting a task | Follow the project’s links to the [canonical document](en/docs/standards/documentation-architecture.md) for each relevant topic. Read the [constraints and steps](en/docs/standards/progressive-loading.md) you need before acting. |
| Finishing any task | Run an [Update](en/docs/standards/knowledge-lifecycle.md#update). Edit lasting changes in place and check affected references. If nothing changed, you’re done. No checklist is required. |
| Resuming work across phases | Use [one standalone plan](en/templates/records/execution-plan.md.template) to record the goal, progress, blockers and next step. |
| Reviewing the documentation system | Run an [Audit](en/docs/standards/audit-and-evolution.md) to compare rules, documents, facts and checks. Fix and verify issues within your authority. |

Follow the project’s requirements for worktrees, branches, commits, pushes, releases and acceptance. Adopting this guide grants no additional permissions and leaves existing safeguards in place.

## Adoption and trade-offs

[New projects](en/adoption/new-project.md) can start with a README. [Existing projects](en/adoption/existing-project.md) should keep entry points that work. Check [compatibility and migration](en/adoption/versioning.md) before upgrading.

- **Core** defines the [six design principles](en/docs/principles/design-principles.md) and a [framework for trade-offs](en/docs/principles/decision-framework.md).
- **Standard** describes [recommended practices](en/docs/standards/index.md). Adapt the [templates](en/templates/README.md) to your risks and tools.
- **Extension** offers optional techniques such as [generation and automated checks](en/docs/extensions/index.md). Introduce them when they address repetitive work or a known risk.

See [project profiles](en/profiles/README.md) for suggested combinations or browse the [documentation index](en/docs/index.md).

## Check the kit

Run these commands from the repository root with Node.js 22 or later. No third-party dependencies are required.

```powershell
node tooling/check-kit.test.mjs
node tooling/check-kit.mjs
node tooling/rehearse-blank-project.mjs
```

The checks cover local links, anchors, placeholders and template initialization. Each adopting project still needs to verify its own rules, facts and tool behavior.

## License

Agent Docs Kit is available under the [MIT License](LICENSE).
