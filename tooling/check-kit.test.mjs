import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const toolingDir = path.dirname(fileURLToPath(import.meta.url))
const checker = path.join(toolingDir, 'check-kit.mjs')
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-docs-kit-test-'))
let caseNumber = 0

function runCase(name, files, expectedStatus, expectedMessage = null, args = []) {
  const root = path.join(tempRoot, 'case-' + (++caseNumber))
  for (const [relative, content] of Object.entries(files)) {
    const target = path.join(root, relative)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, content, 'utf8')
  }

  const result = spawnSync(process.execPath, [checker, '--root', root, ...args], {
    cwd: toolingDir,
    encoding: 'utf8'
  })
  const output = (result.stdout ?? '') + (result.stderr ?? '')
  assert.equal(result.error, undefined, name + ': checker process failed')
  assert.equal(result.status, expectedStatus, name + ': unexpected exit status\n' + output)
  if (expectedMessage) {
    assert.ok(output.includes(expectedMessage), name + ': expected message not found\n' + output)
  }
  console.log('[check-kit-test] PASS: ' + name)
}

try {
  runCase('valid local links, duplicate heading anchors, external URLs and fenced examples', {
    'docs/index.md': [
      '# Index',
      '',
      '[Guide](guide.md#repeat-1)',
      '[External](https://example.com/docs)',
      '',
      '```md',
      '[Fenced example](missing.md#not-real)',
      '```',
      ''
    ].join('\n'),
    'docs/guide.md': '# Guide\n\n## Repeat\n\n## Repeat\n'
  }, 0, '[check-kit] PASS')

  runCase('angle-bracket destination containing spaces', {
    'docs/index.md': '# Index\n\n[Guide](<guide file.md>)\n',
    'docs/guide file.md': '# Guide\n'
  }, 0, '[check-kit] PASS')

  runCase('encoded filename delimiters and percent signs are decoded once', {
    'index.md': '[Guide](guide%232.md?view=full#100%25)\n',
    'guide#2.md': '# 100%\n'
  }, 0, '[check-kit] PASS')

  runCase('an encoded filename delimiter cannot hide a missing file', {
    'index.md': '[Missing](guide.md%23appendix)\n',
    'guide.md': '# Appendix\n'
  }, 1, 'missing local target')

  runCase('fenced code does not shift diagnostics to another line', {
    'index.md': '~~~md\n[Example](ignored.md)\n~~~\n[Actual](missing.md)\n'
  }, 1, 'index.md:4: missing local target: missing.md')

  runCase('no checked documents cannot pass', {
    'only.md.template': '# Example\n'
  }, 1, 'no Markdown files', ['--no-templates'])

  runCase('a missing root argument cannot fall back to another project', {
    'index.md': '# Example\n'
  }, 1, '--root requires a path', ['--root'])

  runCase('unknown flags are rejected', {
    'index.md': '# Example\n'
  }, 1, 'unknown option', ['--no-template'])

  runCase('missing local target is rejected', {
    'docs/index.md': '# Index\n\n[Missing](missing.md)\n'
  }, 1, 'missing local target: missing.md')

  runCase('missing heading anchor is rejected', {
    'docs/index.md': '# Index\n\n[Guide](guide.md#absent)\n',
    'docs/guide.md': '# Guide\n'
  }, 1, 'missing heading docs')

  runCase('link escaping the checker root is rejected', {
    'docs/index.md': '# Index\n\n[Outside](../../outside.md)\n'
  }, 1, 'link escapes kit root')

  runCase('unresolved placeholder in a regular document is rejected', {
    'docs/index.md': '# <PROJECT_NAME>\n'
  }, 1, 'unresolved template placeholder <PROJECT_NAME>')

  runCase('template placeholders and intended template destinations are accepted', {
    'templates/docs/index.md.template': '# <PROJECT_NAME>\n\n[Guide](project-guide.md)\n',
    'templates/docs/project-guide.md.template': '# <PROJECT_NAME> Guide\n'
  }, 0, '[check-kit] PASS')

  runCase('the project root, docs and installed skills link to each other', {
    'templates/project/AGENTS.md.template': '# Entry\n\n[Docs](docs/index.md)\n',
    'templates/docs/index.md.template': '# Project\n\n[Rules](../AGENTS.md)\n',
    'templates/docs/documentation.md.template': '# Rules\n\n## Audit\n',
    'templates/skills/audit-project-docs/SKILL.md.template': '# Audit\n\n[Rules](../../../docs/documentation.md#audit)\n'
  }, 0, '[check-kit] PASS')

  runCase('an archived project index resolves in its installed directory', {
    'templates/docs/index.md.template': '# Index\n\n[History](archive/index.md)\n',
    'templates/docs/archive-index.md.template': '# History\n\n[Back](../index.md)\n'
  }, 0, '[check-kit] PASS')

  runCase('a kit file cannot mask a missing project template', {
    'AGENTS.md': '# Kit only\n',
    'templates/docs/index.md.template': '# Index\n\n[Rules](../AGENTS.md)\n'
  }, 1, 'missing local target: ../AGENTS.md')

  runCase('an anchor in the kit cannot mask an invalid template anchor', {
    'docs/index.md': '# Kit\n\n## Audit\n',
    'templates/docs/index.md.template': '# Project\n',
    'templates/project/AGENTS.md.template': '# Entry\n\n[Audit](docs/index.md#audit)\n'
  }, 1, 'missing heading templates')

  runCase('an installed skill cannot escape the future project', {
    'templates/skills/check/SKILL.md.template': '# Check\n\n[Outside](../../../../outside.md)\n'
  }, 1, 'link escapes kit root')

  runCase('the root README can explicitly link to both languages', {
    'README.md': '[Chinese](zh-CN/README.md) [Guide](en/guide.md)',
    'zh-CN/README.md': '# Index',
    'en/guide.md': '# Guide'
  }, 0, '[check-kit] PASS')

  runCase('translated pages cannot silently switch languages', {
    'zh-CN/docs/index.md': '[Guide](../../en/guide.md)',
    'en/guide.md': '# Guide'
  }, 1, 'link leaves language directory')

  runCase('a translated template cannot use the other project tree', {
    'en/templates/docs/index.md.template': '[Guide](../../zh-CN/docs/guide.md)',
    'zh-CN/templates/docs/guide.md.template': '# Guide'
  }, 1, 'link escapes kit root')

  runCase('a missing template cannot fall back to another language', {
    'zh-CN/templates/docs/index.md.template': '[Rules](../AGENTS.md)',
    'en/templates/project/AGENTS.md.template': '# Rules'
  }, 1, 'missing local target: ../AGENTS.md')

  runCase('malformed URL encoding is reported without crashing', {
    'docs/index.md': '# Index\n\n[Bad](bad%ZZ.md)\n'
  }, 1, 'invalid URL encoding in link: bad%ZZ.md')
} finally {
  assert.equal(path.dirname(path.resolve(tempRoot)), path.resolve(os.tmpdir()))
  fs.rmSync(tempRoot, { recursive: true, force: true })
}

// The repository landing page mirrors the English README with root-relative paths.
const kit = path.dirname(toolingDir)
const read = file => fs.readFileSync(path.join(kit, file), 'utf8').replaceAll('\r\n', '\n')
const landing = read('en/README.md').replace(/\]\(([^)]+)\)/g, (_, target) =>
  '](' + path.posix.join('en', target) + ')')
assert.equal(read('README.md'), '[简体中文](zh-CN/README.md)\n\n' + landing)
console.log('[check-kit-test] PASS: English landing page and language switch')
caseNumber++

function documents(language) {
  return fs.readdirSync(path.join(kit, language), { recursive: true })
    .filter(file => /\.md(?:\.template)?$/.test(file) && file !== 'LICENSE.md').sort()
}
const english = documents('en')
assert.deepEqual(english, documents('zh-CN'), 'language directories must cover the same documents')
for (const file of english) {
  const fields = language => read(path.join(language, file)).match(/<[A-Z][A-Z0-9_]*>/g) ?? []
  assert.deepEqual(fields('en'), fields('zh-CN'), 'placeholder mismatch in ' + file)
}
console.log('[check-kit-test] PASS: matching documents and template fields')
caseNumber++

console.log('[check-kit-test] PASS: ' + caseNumber + ' regression cases')
