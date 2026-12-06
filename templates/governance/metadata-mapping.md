# <PROJECT_NAME> 元信息 Schema 映射

Kit 版本：<KIT_VERSION>

项目采用格式：<PLAIN_TEXT / YAML_FRONTMATTER / OTHER>

适用范围：<DOCUMENT_TYPES>

| 语义 | 项目字段名 | 序列化位置／格式 | 合法值与校验 | 维护来源 |
|---|---|---|---|---|
| 生命周期 | <FIELD> | <LOCATION> | <ENUM> | <SOURCE> |
| 适用范围 | <FIELD> | <LOCATION> | <FORMAT> | <SOURCE> |
| 验证状态 | <FIELD> | <LOCATION> | <ENUM> | <SOURCE> |
| 验证细节 | <FIELD_OR_BODY_SECTION> | <LOCATION> | <FORMAT> | <SOURCE> |
| 证据来源 | <FIELD_OR_LINKS> | <LOCATION> | <FORMAT> | <SOURCE> |
| 更新时间 | <FIELD> | <LOCATION> | <YYYY-MM-DD> | <SOURCE> |
| 文档用途 | <FIELD_OR_H1> | <LOCATION> | <FORMAT> | <SOURCE> |
| 责任人 | <FIELD_OR_PROJECT_RULE> | <LOCATION> | <FORMAT> | <SOURCE> |

## 模式约束

- 哪些字段对所有文档必填：<REQUIRED_FIELDS>
- 哪些字段按文档类型选填：<OPTIONAL_FIELDS>
- 日期、枚举、重复键和缺失字段如何处理：<PARSER_RULES>
- 生成字段与人工字段的边界：<GENERATED_VS_MANUAL>
- 历史文档如何迁移：<MIGRATION_RULES>

## 工具与验证

- 解析器／检查器：<TOOL>
- 正例、反例和边界测试：<TESTS>
- schema 变更兼容策略：<COMPATIBILITY>
