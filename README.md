# Agent Docs Kit

一套供不同软件项目参考和裁剪的文档治理规范。它定义可复用的设计原则、推荐标准、可选扩展、项目类型配置与实施模板，不要求所有项目复制相同目录、字段、工具或工作流。

**当前版本：** 1.2.0

## 目标

帮助项目建立能够长期接管、真实可追溯、职责清晰、按需加载、风险相称并可自我纠偏的知识与规则体系。

本 Kit 统一设计目标和质量判断；项目可根据风险、规模、团队和工具链选择不同实现。

## 三层规范

| 层次 | 内容 | 使用方式 |
|---|---|---|
| **Core** | 六项设计原则、事实与证据边界、不得虚报验证、授权边界 | 遵循设计目标，实现方式可不同 |
| **Standard** | 文档架构、知识生命周期、渐进加载、证据、审计与演进 | 推荐基准；调整时记录理由 |
| **Extension** | 工作包、跨仓库治理、自动索引、源码生成、检查器、CI / Git Hook、高风险门禁 | 仅在实际收益大于维护成本时采用 |

Profiles 是不同项目类型的组合建议，不是第四种强制层级。

## 快速采用

1. 阅读 [六项设计原则](docs/principles/design-principles.md) 和 [决策框架](docs/principles/decision-framework.md)。
2. 在 [项目类型 Profiles](profiles/README.md) 中选择主 Profile；复杂项目可叠加少量扩展。
3. 复制并裁剪 [项目接入模板](templates/README.md)。
4. 按需建立采纳矩阵和原则—规则—机制映射。
5. 先落地索引、主文档、维护流程和必要证据要求，再决定是否需要自动检查器与提交门禁。
6. 通过真实任务和独立巡检验证可接管性、可追溯性和维护成本。

## 自检

需要 Node.js 22 或更新版本，无第三方依赖：

```powershell
node tooling/check-kit.test.mjs
node tooling/check-kit.mjs
node tooling/rehearse-blank-project.mjs
```

这些检查验证规范包自身的结构、链接、模板和初始化流程，不替代采用项目的语义审计与运行验收。

## 本 Kit 不是什么

- 不是必须照搬的目录脚手架。
- 不是特定项目的生产运维规则或专用检查器移植。
- 不是统一的编号、风险等级或审批制度。
- 不是以更多文档、测试和 Hook 为目标的治理框架。
- 不替代项目自身的安全政策、用户授权、法规要求或工程规范。

## 目录

- [规范索引](docs/index.md)
- [设计原则](docs/principles/index.md)
- [标准体系](docs/standards/index.md)
- [项目类型 Profiles](profiles/README.md)
- [模板库](templates/README.md)
- [自动化工具设计](tooling/checker-design.md)
- [CI 与 Git Hook](tooling/ci-and-hooks.md)
- [接入指南](adoption/README.md)

## 许可证

本工具包采用 [MIT 许可证](LICENSE)。
