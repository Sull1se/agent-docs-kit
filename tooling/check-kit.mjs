import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

function walkMarkdown(root) {
  const found = []
  const ignored = new Set(['.git', 'node_modules', 'scratch', '.tmp', 'build', 'dist'])
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory() && ignored.has(entry.name)) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) visit(full)
      else if (entry.isFile() && (entry.name.endsWith('.md') || entry.name.endsWith('.md.template'))) found.push(full)
    }
  }
  visit(root)
  return found.sort()
}

function slugify(value) {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\x60([^\x60]+)\x60/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pd}\s]/gu, '')
    .replace(/\s+/g, '-')
}

// Keep line offsets intact. A shorter or different fence is part of the example.
function withoutFences(raw) {
  let fence = ''
  return raw.split(/\r?\n/).map(line => {
    const marker = line.match(/^\s*(`{3,}|~{3,})(.*)$/)
    if (!fence) {
      if (!marker) return line
      fence = marker[1]
    } else if (marker && marker[1].startsWith(fence) && !marker[2].trim()) {
      fence = ''
    }
    return ''
  }).join('\n')
}

function headingsOf(content) {
  const headings = new Set()
  const counts = new Map()
  for (const line of withoutFences(content).split('\n')) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/)
    if (!match) continue
    const raw = match[1].trim()
    const base = slugify(raw)
    const count = counts.get(base) ?? 0
    counts.set(base, count + 1)
    const slug = count ? base + '-' + count : base
    headings.add(slug)
    headings.add(raw)
    headings.add(encodeURIComponent(slug))
  }
  return headings
}

const languages = new Set(['en', 'zh-CN'])

// Resolve links in installable templates against the future project tree.
// A similarly named file in the kit must never mask a missing template.
function templateDestination(root, file) {
  const rel = path.relative(root, file).split(path.sep)
  if (languages.has(rel[0])) root = path.join(root, rel.shift())
  if (rel[0] !== 'templates' || !file.endsWith('.md.template')) return null
  const output = rel.at(-1).slice(0, -'.template'.length)
  if (rel[1] === 'project') return path.join(root, output)
  if (rel[1] === 'docs') {
    if (output === 'archive-index.md') return path.join(root, 'docs', 'archive', 'index.md')
    return path.join(root, 'docs', output)
  }
  if (rel[1] === 'skills' && rel.length === 4) {
    return path.join(root, '.agents', 'skills', rel[2], output)
  }
  return null
}

export function validateRoot(root, { includeTemplates = true } = {}) {
  root = path.resolve(root)
  const errors = []
  let localLinks = 0
  let anchorLinks = 0
  let placeholders = 0
  let intentionalPlaceholders = 0
  const files = walkMarkdown(root).filter(file => includeTemplates || !file.endsWith('.md.template'))

  if (!files.length) errors.push('no Markdown files in the selected scope')
  const project = new Map()
  for (const file of files) {
    const destination = templateDestination(root, file)
    if (destination) project.set(destination, file)
  }

  for (const file of files) {
    const relativeParts = path.relative(root, file).split(path.sep)
    const language = languages.has(relativeParts[0]) ? relativeParts.shift() : null
    const isTemplate = file.endsWith('.template') || relativeParts[0] === 'templates'
    const raw = fs.readFileSync(file, 'utf8')
    const matches = [...raw.matchAll(/<([A-Z][A-Z0-9_ /-]*)>/g)]
    if (isTemplate) {
      intentionalPlaceholders += matches.length
    } else if (matches.length) {
      placeholders += matches.length
      for (const match of matches) {
        const line = raw.slice(0, match.index).split(/\r?\n/).length
        errors.push(path.relative(root, file) + ':' + line + ': unresolved template placeholder ' + match[0])
      }
    }

    const content = withoutFences(raw)
    const destination = templateDestination(root, file)
    const base = path.dirname(destination ?? file)
    const boundary = language && destination ? path.join(root, language) : root
    const linkPattern = /!?\[[^\]]*\]\((<[^>\n]+>|[^)\s]+)(?:\s+["'][^"']*["'])?\)/g
    for (const match of content.matchAll(linkPattern)) {
      let target = match[1].trim()
      if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1).trim()
      if (!target) continue
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) continue
      const line = content.slice(0, match.index).split(/\r?\n/).length
      const hashAt = target.indexOf('#')
      const targetPath = hashAt < 0 ? target : target.slice(0, hashAt)
      let cleanPath, fragment
      try {
        cleanPath = decodeURIComponent(targetPath.split('?')[0])
        fragment = hashAt < 0 ? '' : decodeURIComponent(target.slice(hashAt + 1))
      } catch {
        errors.push(path.relative(root, file) + ':' + line + ': invalid URL encoding in link: ' + target)
        continue
      }
      const requested = cleanPath ? path.resolve(base, cleanPath) : file
      if (!requested.startsWith(boundary.endsWith(path.sep) ? boundary : boundary + path.sep) && requested !== boundary) {
        errors.push(path.relative(root, file) + ':' + line + ': link escapes kit root: ' + target)
        continue
      }
      const targetLanguage = path.relative(root, requested).split(path.sep)[0]
      if (language && targetLanguage !== language && !(language === 'en' && requested === path.join(root, 'LICENSE'))) {
        errors.push(path.relative(root, file) + ':' + line + ': link leaves language directory: ' + target)
        continue
      }
      const resolved = destination && cleanPath ? project.get(requested) : requested
      if (!resolved || !fs.existsSync(resolved)) {
        errors.push(path.relative(root, file) + ':' + line + ': missing local target: ' + target)
        continue
      }
      localLinks++

      if (fragment && /\.(?:md|md\.template)$/i.test(resolved)) {
        anchorLinks++
        const headings = headingsOf(fs.readFileSync(resolved, 'utf8'))
        if (!headings.has(fragment) && !headings.has(slugify(fragment))) {
          errors.push(path.relative(root, file) + ':' + line + ': missing heading ' + path.relative(root, resolved) + '#' + fragment)
        }
      }
    }
  }
  return { files: files.length, localLinks, anchorLinks, placeholders, intentionalPlaceholders, errors }
}

function parseArgs(argv) {
  const options = { root: process.cwd(), includeTemplates: true }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--root') {
      if (!argv[i + 1] || argv[i + 1].startsWith('--')) throw new Error('--root requires a path')
      options.root = argv[++i]
    } else if (argv[i] === '--no-templates') options.includeTemplates = false
    else if (argv[i] === '--help') options.help = true
    else throw new Error('unknown option: ' + argv[i])
  }
  return options
}

function main() {
  const options = parseArgs(process.argv.slice(2))
  if (options.help) {
    console.log('Usage: node tooling/check-kit.mjs [--root PATH] [--no-templates]')
    return
  }
  const result = validateRoot(options.root, { includeTemplates: options.includeTemplates })
  console.log('[check-kit] root=' + path.resolve(options.root))
  console.log('[check-kit] Markdown=' + result.files + ', localLinks=' + result.localLinks + ', anchors=' + result.anchorLinks + ', intentionalTemplatePlaceholders=' + result.intentionalPlaceholders + ', unresolvedPlaceholders=' + result.placeholders)
  if (result.errors.length) {
    console.error('[check-kit] FAIL: ' + result.errors.length + ' issue(s)')
    for (const error of result.errors) console.error('  - ' + error)
    process.exitCode = 1
  } else {
    console.log('[check-kit] PASS')
  }
}

if (process.argv[1] && fs.existsSync(process.argv[1]) && pathToFileURL(fs.realpathSync(process.argv[1])).href === import.meta.url) {
  try {
    main()
  } catch (error) {
    console.error('[check-kit] FAIL: ' + error.message)
    process.exitCode = 1
  }
}
