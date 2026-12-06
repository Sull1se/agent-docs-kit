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
  '<CURRENT_VERIFICATION_SUMMARY>': '仅完成模板初始化和文档结构检查；业务行为未验证。',
  '<SOURCE_OR_DECISION_LINKS>': '本次隔离模板演练。',
  '<YYYY-MM-DD>': new Date().toISOString().slice(0, 10),
  '<ONE_SHORT_PARAGRAPH_DESCRIBING_PURPOSE_AND_CURRENT_STATE>': '这是一次性模板演练项目，用于检查轻量 Profile 的最小入口、项目指南和收尾规则是否可以独立成立。',
  '<OPTIONAL_QUALITY_TASK_ROW>': '',
  '<OPTIONAL_ARCHIVE_TASK_ROW>': '',
  '<OPTIONAL_GOVERNANCE_PRINCIPLES_DOC_ROW>': '',
  '<OPTIONAL_FULL_DOCUMENTATION_ROW>': '',
  '<OPTIONAL_QUALITY_DOC_ROW>': '',
  '<OPTIONAL_HISTORY_SECTION>': '',
  '<CURRENT_VERIFICATION_STATUS>': '仅完成文档模板结构检查；业务行为未验证。',
  '<SOURCE_LINKS_OR_DECISIONS>': '本次隔离模板演练。',
  '<PROJECT_PURPOSE_AND_BOUNDARIES>': '本项目仅用于验证文档治理模板，不包含实际业务功能。',
  '<STABLE_CURRENT_FACTS>': '当前没有真实业务事实。',
  '<MODULE>': '示例模块',
  '<RESPONSIBILITY>': '展示主文档如何维护模块职责。',
  '<SOURCE>': 'docs/project-guide.md',
  '<CONSTRAINT>': '不连接外部服务，不处理真实数据。',
  '<KNOWN_LIMITATIONS_OR_NONE>': '本次不验证业务行为。',
  '<LINKS_TO_DOMAIN_DOCUMENTS>': '进一步阅读请从 docs/index.md 导航。',
  '<DOCUMENTATION_VERIFICATION_STATUS>': '文档结构检查通过；业务行为未验证。'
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

const outputs = [
  ['project/AGENTS.md.template', 'AGENTS.md'],
  ['docs/index.md.template', 'docs/index.md'],
  ['docs/project-guide.md.template', 'docs/project-guide.md'],
  ['docs/documentation-lite.md.template', 'docs/documentation-lite.md']
]

try {
  for (const [source, destination] of outputs) {
    const target = path.join(fixture, destination)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, render(path.join(templateRoot, source)), 'utf8')
  }

  const checker = path.join(kitRoot, 'tooling', 'check-kit.mjs')
  const result = spawnSync(process.execPath, [checker, '--root', fixture, '--no-templates'], {
    cwd: kitRoot,
    encoding: 'utf8'
  })
  if (result.stdout) process.stdout.write(result.stdout)
  if (result.stderr) process.stderr.write(result.stderr)
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error('空白项目文档检查失败，退出码：' + result.status)

  const expected = ['AGENTS.md', 'docs/index.md', 'docs/project-guide.md', 'docs/documentation-lite.md']
  for (const relative of expected) {
    if (!fs.existsSync(path.join(fixture, relative))) throw new Error('初始化缺少文件：' + relative)
  }
  console.log('[rehearse] PASS: minimal lightweight profile initialized and validated.')
  console.log('[rehearse] files=' + expected.length + '; no unresolved placeholders; all local links and the maintenance anchor resolve.')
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
