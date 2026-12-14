# <PROJECT_NAME> 生成内容映射

| 生成目标 | 唯一事实源 | 提取字段／算法 | 生成标记 | 是否允许手工编辑 | Check 行为 | Sync 行为 | 回归测试 |
|---|---|---|---|---|---|---|---|
| <TARGET_FILE_AND_SECTION> | <SOURCE_FILES> | <FIELDS_OR_LOGIC> | <START_END_MARKERS> | <YES_NO_AND_BOUNDARY> | <READ_ONLY_COMPARISON> | <IDEMPOTENT_UPDATE> | <TEST_LINK> |

## 输入快照

- 工作区输入：<WORKTREE_INPUTS>
- 暂存区输入：<STAGED_INPUTS>
- 生成工具版本：<TOOL_VERSION>
- 运行环境：<ENVIRONMENT>

## 失败与恢复

- 源文件缺失或歧义：<STOP_BEHAVIOR>
- 生成区被手工修改：<DETECTION_AND_REPAIR>
- Sync 中断：<RECOVERY>
- 兼容性变化：<MIGRATION>

## 保护边界

- 禁止生成或写入的敏感字段：<SECRETS_AND_PRIVATE_DATA>
- 不允许自动生成的语义结论：<USER_ACCEPTANCE_RISK_DECISIONS>
- 检查器与测试的保护级别：<GUARDRAIL_POLICY>
