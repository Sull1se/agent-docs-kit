# 模板库

模板用于快速建立项目文档，不是必须全部复制的脚手架。复制前先选择 [Profile](../profiles/README.md)，再按 [新项目接入](../adoption/new-project.md) 或 [现有项目对齐](../adoption/existing-project.md) 裁剪。

## 轻量项目核心模板

- [AGENTS.md](project/AGENTS.md.template)
- [docs/index.md](docs/index.md.template)
- [项目指南](docs/project-guide.md.template)
- [轻量文档维护规则](docs/documentation-lite.md.template)

以上四份模板可以构成一个小型项目的最小文档入口；质量清单和归档索引按需增加。

## 复杂项目可选模板

- [documentation-principles.md](docs/documentation-principles.md.template)
- [完整 documentation.md](docs/documentation.md.template)
- [quality.md](docs/quality.md.template)
- [archive/index.md](docs/archive-index.md.template)

## Skills

先阅读 [Skill 模板与多平台发现说明](skills/README.md)，按项目选择：
- [基础 Skill](skills/SKILL.md.template)
- [带治理元信息的 Skill](skills/SKILL-with-metadata.md.template)
- [Claude 发现入口](skills/claude-discovery-entry.md.template)
- [文档更新 Skill 示例](skills/update-project-docs/SKILL.md.template)
- [Audit Skill](skills/audit-project-docs/SKILL.md.template)

只有项目 Agent 工具链支持 Skills 且存在重复工作流时才采用；多平台入口仅在目标平台确实需要时创建。

## 记录

- [决策记录](records/decision.md.template)
- [执行计划](records/execution-plan.md.template)
- [验证报告](records/verification.md.template)
- [独立审计报告](records/audit-report.md.template)
- [工作包与续接记录](records/work-package.md.template)

## 治理矩阵

- [采纳矩阵](governance/adoption-matrix.md)
- [原则—规则—机制映射](governance/principle-rule-mechanism-map.md)
- [元信息语义映射](governance/metadata-mapping.md)
- [生成内容映射](governance/generated-content-map.md)
- [检查器与回归测试矩阵](governance/checker-test-matrix.md)

## 使用要求

- 替换所有 `<PLACEHOLDER>`，删除不适用段落。
- 不要保留与项目无关的目录、字段或编号。
- 模板中的“推荐”不自动成为项目强制规则；项目采纳后应在本地规则中明确。
- 建立本地规则后，检查索引、链接、读取时机和唯一职责。
- 项目元信息可以使用平面文本或 YAML Frontmatter；先选择并记录 schema，再让检查器适配，不要同时维护两套竞争性字段。
