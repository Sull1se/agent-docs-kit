# 模板库

小项目可在 README 内说明当前用法、限制和两种维护方式。已有项目先看[对齐指南](../adoption/existing-project.md)，保留原路径和执行约定。

## 需要分层时

| 起始模板 | 落地位置 | 用途 |
|---|---|---|
| [常驻规则](project/AGENTS.md.template) | `AGENTS.md` | 项目范围、已有安全与执行要求、入口 |
| [索引](docs/index.md.template) | `docs/index.md` | 按任务导航 |
| [项目指南](docs/project-guide.md.template) | `docs/project-guide.md` | 当前结论及使用限制 |
| [轻量规则](docs/documentation-lite.md.template)或[完整规则](docs/documentation.md.template) | `docs/documentation.md` | **二选一**，共用 Update 与 Audit 锚点 |

复制后替换 `<PLACEHOLDER>` 形式的字段，删掉无关段落。每个待填字段用英文大写字母开头，后续只用大写字母、数字和下划线。核对目标路径、锚点和独有职责。按项目需要把规则内嵌或改名，同步调整链接。用一项无变化任务和一项需要修正事实的任务试走入口。

## 有明确用途时再选

- 任务确需交接时只用一份[独立计划](records/execution-plan.md.template)。
- 平台支持时使用[基础 Skill、发现入口和两项维护 Skill](skills/README.md)。
- 有持续缺口或历史材料时选择[质量清单](docs/quality.md.template)、[归档索引](docs/archive-index.md.template)。后者放在 `docs/archive/index.md`。
- 需要独立留存时可选[决策](records/decision.md.template)、[验证](records/verification.md.template)、[审计](records/audit-report.md.template)。一般任务直接在已有文档和回报中说明即可。
- 复杂项目可参考[治理原则](docs/documentation-principles.md.template)、[原则与机制映射](governance/principle-rule-mechanism-map.md)、[生成内容映射](governance/generated-content-map.md)和[检查器回归矩阵](governance/checker-test-matrix.md)。已有工具或规则能说明时无需再填表。
