import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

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

function headingsOf(content) {
  const headings = new Set()
  const counts = new Map()
  let inFence = false
  const backticks = String.fromCharCode(96).repeat(3)
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (trimmed.startsWith(backticks) || trimmed.startsWith('~~~')) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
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

function intendedBase(root, file) {
  const rel = path.relative(root, file).split(path.sep)
  if (rel[0] === 'templates' && rel[1] === 'project') return root
  if (rel[0] === 'templates' && rel[1] === 'docs') return path.join(root, 'docs')
  if (rel[0] === 'templates' && rel[1] === 'skills' && rel.length >= 4) {
    return path.join(root, '.agents', 'skills', rel[2])
  }
  return path.dirname(file)
}

function resolveTemplateFallback(root, file, targetPath) {
  const rel = path.relative(root, file).split(path.sep)
  if (rel[0] !== 'templates' || rel[1] !== 'docs' || !targetPath) return null
  const normalized = path.posix.normalize(targetPath.replaceAll('\\', '/'))
  let candidate
  if (normalized === '../AGENTS.md') {
    candidate = path.join(root, 'templates', 'project', 'AGENTS.md.template')
  } else if (normalized === 'archive/index.md') {
    candidate = path.join(root, 'templates', 'docs', 'archive-index.md.template')
  } else if (!normalized.startsWith('../') && normalized.endsWith('.md')) {
    candidate = path.join(root, 'templates', 'docs', normalized + '.template')
  }
  return candidate && fs.existsSync(candidate) ? candidate : null
}

export function validateRoot(root, { includeTemplates = true } = {}) {
  root = path.resolve(root)
  const errors = []
  let localLinks = 0
  let anchorLinks = 0
  let placeholders = 0
  let intentionalPlaceholders = 0
  const files = walkMarkdown(root).filter(file => includeTemplates || !file.endsWith('.md.template'))

  for (const file of files) {
    const relativeParts = path.relative(root, file).split(path.sep)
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

    const fencePattern = new RegExp(String.fromCharCode(96).repeat(3) + '[\\s\\S]*?' + String.fromCharCode(96).repeat(3) + '|~~~[\\s\\S]*?~~~', 'g')
    const content = raw.replace(fencePattern, '')
    const base = intendedBase(root, file)
    const linkPattern = /!?\[[^\]]*\]\((<[^>\n]+>|[^)\s]+)(?:\s+["'][^"']*["'])?\)/g
    for (const match of content.matchAll(linkPattern)) {
      let target = match[1].trim()
      if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1).trim()
      if (!target) continue
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) continue
      const line = content.slice(0, match.index).split(/\r?\n/).length
      try {
        target = decodeURIComponent(target)
      } catch {
        errors.push(path.relative(root, file) + ':' + line + ': invalid URL encoding in link: ' + target)
        continue
      }
      const hashAt = target.indexOf('#')
      const targetPath = hashAt < 0 ? target : target.slice(0, hashAt)
      const fragment = hashAt < 0 ? '' : target.slice(hashAt + 1)
      const cleanPath = targetPath.split('?')[0]
      let resolved = cleanPath ? path.resolve(base, cleanPath) : file

      if (!fs.existsSync(resolved) && isTemplate) {
        const fallback = resolveTemplateFallback(root, file, cleanPath)
        if (fallback) resolved = fallback
      }

      if (!resolved.startsWith(root + path.sep) && resolved !== root) {
        errors.push(path.relative(root, file) + ':' + line + ': link escapes kit root: ' + target)
        continue
      }
      if (!fs.existsSync(resolved)) {
        errors.push(path.relative(root, file) + ':' + line + ': missing local target: ' + target)
        continue
      }
      localLinks++

      if (fragment && /\.(?:md|md\.template)$/i.test(resolved)) {
        anchorLinks++
        const headings = headingsOf(fs.readFileSync(resolved, 'utf8'))
        let decoded
        try {
          decoded = decodeURIComponent(fragment)
        } catch {
          errors.push(path.relative(root, file) + ':' + line + ': invalid URL encoding in anchor: ' + fragment)
          continue
        }
        if (!headings.has(decoded) && !headings.has(slugify(decoded))) {
          errors.push(path.relative(root, file) + ':' + line + ': missing heading ' + path.relative(root, resolved) + '#' + decoded)
        }
      }
    }
  }
  return { files: files.length, localLinks, anchorLinks, placeholders, intentionalPlaceholders, errors }
}

function parseArgs(argv) {
  const options = { root: process.cwd(), includeTemplates: true }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--root' && argv[i + 1]) options.root = argv[++i]
    else if (argv[i] === '--no-templates') options.includeTemplates = false
    else if (argv[i] === '--help') options.help = true
  }
  return options
}

const options = parseArgs(process.argv.slice(2))
if (options.help) {
  console.log('Usage: node tooling/check-kit.mjs [--root PATH] [--no-templates]')
} else {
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
