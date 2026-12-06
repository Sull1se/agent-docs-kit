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
    'templates/project/AGENTS.md.template': '# <PROJECT_NAME> rules\n',
    'templates/docs/index.md.template': '# <PROJECT_NAME>\n\n[Guide](project-guide.md)\n[Rules](../AGENTS.md)\n',
    'templates/docs/project-guide.md.template': '# <PROJECT_NAME> Guide\n'
  }, 0, '[check-kit] PASS')

  runCase('malformed URL encoding is reported without crashing', {
    'docs/index.md': '# Index\n\n[Bad](bad%ZZ.md)\n'
  }, 1, 'invalid URL encoding in link: bad%ZZ.md')
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true })
}

console.log('[check-kit-test] PASS: ' + caseNumber + ' regression cases')
