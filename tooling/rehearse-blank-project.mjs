import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const kitRoot = path.resolve(scriptDir, '..')
const templateRoot = path.join(kitRoot, 'templates')
const scratchRoot = path.join(kitRoot, 'scratch')
fs.mkdirSync(scratchRoot, { recursive: true })
const fixture = fs.mkdtempSync(path.join(scratchRoot, 'blank-project-'))

const replacements = new Map(Object.entries({
  '<PROJECT_NAME>': 'Blank Sample',
  '<PROJECT_PURPOSE>': '验证轻量文档治理模板初始化的临时示例项目。',
  '<PROJECT_SCOPE>': '仅限 Kit 内隔离 fixture，不访问真实项目。',
  '<SECURITY_AND_DATA_BOUNDARIES>': '不连接外部服务，不访问真实用户数据，不执行生产操作。',
  '<PROJECT_SPECIFIC_ALWAYS_ON_RULES>': '无额外项目专属常驻规则。',
  '<PROJECT_PURPOSE_AND_BOUNDARIES>': '仅演练文档入口和项目规则。',
  '<ENTRY_AND_PREREQUISITES>': '从项目索引按需阅读。',
  '<STABLE_CURRENT_FACTS>': '示例不含业务功能。',
  '<CONSTRAINTS_AND_RECOVERY>': '仅在隔离目录操作。',
  '<PROJECT_SPECIFIC_SCOPE_AND_DIRECTORY_LAYOUT>': '仅维护 docs 和项目 Skill 入口。'
}))

function render(templatePath) {
  const source = fs.readFileSync(templatePath, 'utf8')
  const rendered = source.replace(/<[^>\n]+>/g, token => {
    if (!replacements.has(token)) throw new Error('未登记的模板占位符：' + token + '（' + path.relative(kitRoot, templatePath) + '）')
    return replacements.get(token)
  })
  if (/<[A-Z][A-Z0-9_ /-]*>/.test(rendered)) {
    throw new Error('模板仍有未替换占位符：' + path.relative(kitRoot, templatePath))
  }
  return rendered
}

function rehearse(profile, rules, withSkills) {
  const project = path.join(fixture, profile)
  const outputs = [
    ['project/AGENTS.md.template', 'AGENTS.md'],
    ['docs/index.md.template', 'docs/index.md'],
    ['docs/project-guide.md.template', 'docs/project-guide.md'],
    ['docs/' + rules + '.md.template', 'docs/documentation.md']
  ]
  if (withSkills) {
    for (const name of ['update-project-docs', 'audit-project-docs']) {
      outputs.push(['skills/' + name + '/SKILL.md.template', '.agents/skills/' + name + '/SKILL.md'])
    }
  }
  for (const [source, destination] of outputs) {
    const target = path.join(project, destination)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, render(path.join(templateRoot, source)), 'utf8')
  }
  const checker = path.join(kitRoot, 'tooling', 'check-kit.mjs')
  const result = spawnSync(process.execPath, [checker, '--root', project, '--no-templates'], {
    cwd: kitRoot,
    encoding: 'utf8'
  })
  if (result.stdout) process.stdout.write(result.stdout)
  if (result.stderr) process.stderr.write(result.stderr)
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error('空白项目文档检查失败，退出码：' + result.status)
  for (const [, destination] of outputs) {
    const content = fs.readFileSync(path.join(project, destination), 'utf8')
    if (/^\s*(?:[-*]\s+)?(?:\*\*)?(?:验证状态|证据来源|最后更新|verification[ _-]status|evidence[ _-]source|last[ _-]updated)(?:\*\*)?\s*[：:]/im.test(content)) {
      throw new Error('普通模板仍要求旧字段：' + destination)
    }
  }
  console.log('[rehearse] PASS: ' + profile + ' (' + outputs.length + ' files)')
}

try {
  rehearse('lightweight', 'documentation-lite', false)
  rehearse('with-skills', 'documentation', true)
} catch (error) {
  console.error('[rehearse] FAIL:', error.message)
  process.exitCode = 1
} finally {
  const resolvedScratch = path.resolve(scratchRoot) + path.sep
  const resolvedFixture = path.resolve(fixture)
  if (!resolvedFixture.startsWith(resolvedScratch)) {
    console.error('[rehearse] Refusing cleanup outside scratch root:', resolvedFixture)
    process.exitCode = 1
  } else {
    fs.rmSync(resolvedFixture, { recursive: true, force: true })
    if (fs.readdirSync(scratchRoot).length === 0) fs.rmdirSync(scratchRoot)
  }
}
