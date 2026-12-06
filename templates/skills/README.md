# Skill 模板与多平台发现

## 单一平台：最小 Skill

使用 [基础 Skill 模板](SKILL.md.template)。只保留该 Agent 环境要求的发现字段（例如 name、description），把执行步骤、授权边界、验证和 References 放在正文。

## 需要治理元信息的项目

若项目检查器要求 Skill 带有更新时间、适用范围、生命周期和验证状态，使用 [带治理元信息的 Skill 模板](SKILL-with-metadata.md.template)。这些字段属于项目 schema，不是所有 Agent 平台的强制字段。

## 多平台：canonical 正文 + 发现入口

建议把 `.agents/skills/<name>/SKILL.md` 作为 canonical 正文来源；其它平台仅维护最小发现入口，使用 [平台发现入口模板](claude-discovery-entry.md.template) 或适配对应平台格式。

发现入口应保持名称和触发描述与 canonical 正文一致，指向 canonical 正文，不复制执行步骤、References 或授权规则。只有目标平台确实需要独立发现路径时才创建。

单一平台可以直接使用 canonical Skill；多平台环境可以采用 canonical 正文加平台发现入口的模式。两种方式均有效，不要求所有项目采用多平台结构。
