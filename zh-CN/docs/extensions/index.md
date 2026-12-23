# 可选扩展索引

| 何时考虑 | 入口 |
|---|---|
| 配置或源码定义的事实经常与文档不一致 | [生成文档与受保护检查](generated-content-and-guarded-checks.md) |
| 同一种可机械判定的错误反复出现 | [检查器设计](../../tooling/checker-design.md) |
| 已有稳定检查，需要在提交或合并前运行 | [CI 与 Git Hook](../../tooling/ci-and-hooks.md) |

按项目需要选用。先确认具体收益、维护成本和退出方式，现有工具足够时沿用已有实现。
