# 项目类型 Profiles

Profiles 是将 Core 原则、Standard 和可选 Extension 组合起来的参考方案。选择一个最接近的主 Profile，再按需叠加少量内容；不要把 Profile 当成必须完整执行的检查清单。

| Profile | 适用场景 | 重点 |
|---|---|---|
| [轻量项目](lightweight-project.md) | 个人工具、小型脚本、低风险服务 | 最小入口、少量主文档、轻量收尾 |
| [多项目工作空间](multi-project-workspace.md) | 多仓库、多子项目、多个 Agent 或多条工作流 | manifest、根与子项目自治、Git 边界、跨仓库索引与审计 |
| [高风险软件项目](high-risk-software.md) | Android、桌面、后端、数据迁移、签名发布或生产系统 | 版本绑定证据、数据保护、发布链、风险分级 |

Profile 可以叠加，例如多项目工作空间中包含高风险子项目。各类型都保留 [Update](../docs/standards/knowledge-lifecycle.md#update) 和独立 [Audit](../docs/standards/audit-and-evolution.md)。日常流程可内嵌在既有入口，执行约束按项目原规则。
