# 新项目接入

1. **确认边界。** 找到项目范围、维护者和实际工具链。沿用已有的工作树、提交、推送、安全和验收要求。没有规定的事项不由 Kit 强加默认值。
2. **选一个入口。** 小项目可以把使用说明、约束与维护规则放进 README。需要分层时再选[项目类型](../profiles/README.md)和[模板](../templates/README.md)。从入口按需读到各主题唯一主文档。
3. **说明两种维护方式。** 每次结束做 [Update](../docs/standards/knowledge-lifecycle.md#update)，有实质变化才写。独立 [Audit](../docs/standards/audit-and-evolution.md) 复核规则、文档、事实和工具。两者都可写在原入口，无需安装 Skill。
4. **试走一遍。** 选一次无长期变化的查询和一次实际用法变化，检查前者不造记录，后者消除了冲突且能从入口找到新结论。存在跨阶段风险时，再检查独立计划能否安全续接。

没有真实使用者的表格、目录和自动化先不建。多仓库或复杂检查机制需要映射时，可以复用[原则与机制映射](../templates/governance/principle-rule-mechanism-map.md)。
