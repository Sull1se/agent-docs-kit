# 规范索引

生命周期：当前有效

适用范围：Agent Docs Kit 的原则、标准、模板、Profiles、工具设计及接入说明

验证状态：v1.2.0

最后更新：2026-12-06

## 按任务阅读

| 任务 | 首选入口 | 后续阅读 |
|---|---|---|
| 理解整体设计 | [README](../README.md) | [六项原则](principles/design-principles.md) |
| 决定某机制是否采用 | [决策框架](principles/decision-framework.md) | 对应 Standard、Profile |
| 设计文档目录与职责 | [文档架构](standards/documentation-architecture.md) | [知识生命周期](standards/knowledge-lifecycle.md) |
| 设计 Agent 规则和 Skill | [渐进式加载](standards/progressive-loading.md) | [模板库](../templates/README.md) |
| 记录重要事实或验证 | [证据与验证](standards/evidence-and-verification.md) | 验证报告模板 |
| 设计文档维护和 Audit | [审计与规则演进](standards/audit-and-evolution.md) | 两个 Skill 模板 |
| 自动生成文档与配置快照 | [生成内容扩展](extensions/generated-content-and-guarded-checks.md) | [生成内容映射模板](../templates/governance/generated-content-map.md) |
| 决定自动化检查范围 | [检查器设计](../tooling/checker-design.md) | [CI 与 Git Hook](../tooling/ci-and-hooks.md) |
| 新建项目接入 | [新项目接入](../adoption/new-project.md) | Profile、模板 |
| 对齐现有项目 | [现有项目对齐](../adoption/existing-project.md) | [例外与本地差异](../adoption/exceptions.md) |
| 规范包版本升级 | [版本与升级](../adoption/versioning.md) | [采纳矩阵](../templates/governance/adoption-matrix.md) |

## 核心文件

- [六项设计原则](principles/design-principles.md)
- [原则冲突与决策框架](principles/decision-framework.md)
- [文档架构](standards/documentation-architecture.md)
- [知识生命周期](standards/knowledge-lifecycle.md)
- [渐进式加载](standards/progressive-loading.md)
- [证据与验证](standards/evidence-and-verification.md)
- [审计与演进](standards/audit-and-evolution.md)
- [元信息与篇幅治理](standards/metadata-and-length.md)
- [规范层级模型](standards/conformance-model.md)
- [源码驱动文档生成扩展](extensions/generated-content-and-guarded-checks.md)

## 目录

- principles/：核心设计哲学及取舍方式
- standards/：可复用的治理标准
- extensions/：按需采用的扩展
- templates/：可复制并裁剪的起始模板
- profiles/：按项目类型组合标准
- tooling/：自动化检查与 CI / Hook 的设计参考及自检工具
- adoption/：接入、差异、升级说明
