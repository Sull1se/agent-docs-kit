# Agent Docs Kit

**3.0.0** · 给人和 Agent 共用的项目文档治理指南。接手一项任务时，从入口找到当前结论和适用约束，做完后只改下一位接手者会用到的内容。

## 从这里开始

| 场景 | 怎么做 |
|---|---|
| 开始任务 | 从项目入口按需读到[唯一主文档](docs/standards/documentation-architecture.md)，执行前加载必要的[边界和步骤](docs/standards/progressive-loading.md)。 |
| 每次任务结束 | 做一次 [Update](docs/standards/knowledge-lifecycle.md#update)。有长期变化就原位改结论，检查受影响的引用。没有变化就结束，无需写清单。 |
| 需要跨阶段续接 | 用一份[独立计划](templates/records/execution-plan.md.template)记录目标、进度、阻塞和下一步。 |
| 专项巡检 | 用 [Audit](docs/standards/audit-and-evolution.md) 核对规则、文档、事实及检查机制，在授权范围内修复并复查。 |

工作树、分支、提交、推送、发布和验收沿用项目要求。采用这套指南不增加操作权限，也不改变项目已有的保护措施。

## 接入与取舍

[新项目](adoption/new-project.md)可从 README 开始。[现有项目](adoption/existing-project.md)优先沿用有效入口。升级前核对[兼容性与迁移](adoption/versioning.md)。

- **Core** 规定[六项设计原则](docs/principles/design-principles.md)和[取舍依据](docs/principles/decision-framework.md)。
- **Standard** 提供[推荐做法](docs/standards/index.md)。按项目风险和工具链裁剪[模板](templates/README.md)。
- **Extension** 提供[自动生成与检查](docs/extensions/index.md)等可选机制。存在重复工作或已知风险时再引入。

[项目类型](profiles/README.md)给出组合建议。更多入口见[规范索引](docs/index.md)。

## 规范包自检

在仓库根目录用 Node.js 22 或更新版本运行，无第三方依赖。

```powershell
node tooling/check-kit.test.mjs
node tooling/check-kit.mjs
node tooling/rehearse-blank-project.mjs
```

自检覆盖本地链接、锚点、占位符及模板初始化。采用项目仍需核实自身的规则、事实和工具行为。

## 许可证

本工具包采用 [MIT 许可证](LICENSE.md)。
