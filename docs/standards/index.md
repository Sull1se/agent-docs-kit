# 标准体系索引

标准描述可复用的治理方式，不要求每个项目采用完全相同的目录和工具。

## 推荐标准

| 标准 | 主要问题 |
|---|---|
| [文档架构与职责](documentation-architecture.md) | 每类文档应该放什么、由谁作为权威来源；如何管理多仓库与嵌套仓库 |
| [知识生命周期](knowledge-lifecycle.md) | 当前事实、决定、计划、缺口、证据和历史如何流转 |
| [渐进式加载](progressive-loading.md) | Agent 如何按任务读取规则和细节，多个 Agent 平台如何共享 Skill 正文 |
| [证据与验证](evidence-and-verification.md) | 如何使重要结论真实、可追溯且不过度外推 |
| [审计与演进](audit-and-evolution.md) | 如何发现偏移、审查机制和纠正治理体系 |
| [元信息与篇幅](metadata-and-length.md) | 如何控制索引、元信息和文档膨胀，如何适配不同 schema |
| [规范层级模型](conformance-model.md) | Core、Standard、Extension 与项目本地规则的关系 |

## 可选扩展

- [工作包与跨会话交接](../extensions/work-packages-and-handoffs.md)：只用于确有跨阶段、跨会话接管需求的项目。
- [源码驱动的文档生成与受保护检查](../extensions/generated-content-and-guarded-checks.md)：只用于存在稳定事实源、生成区和低误报检查需求的项目。
