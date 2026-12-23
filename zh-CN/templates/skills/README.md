# Skill 模板与发现入口

流程需要在多个任务重复执行且平台支持时再设置 Skill。只有一个入口时可直接把维护约定放入项目规则。

- [基础 Skill](SKILL.md.template) 只保留平台所需的发现字段，正文按阶段提供执行条件、步骤和验证。
- [Update](update-project-docs/SKILL.md.template) 和 [Audit](audit-project-docs/SKILL.md.template) 使用项目根目录下的 `docs/documentation.md`。按实际维护入口修改路径。
- 多平台使用同一份正文，例如 `.agents/skills/<SKILL_NAME>/SKILL.md`。平台需要独立发现时才增加[发现入口](claude-discovery-entry.md.template)，保持名称、触发描述和实际路径一致。

接入后以一次日常收尾和一次独立巡检确认能选对入口。规则只在主文档中维护，发现入口不复制流程。
