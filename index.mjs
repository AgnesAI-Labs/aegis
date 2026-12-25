import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const SKILLS_ROOT = fileURLToPath(new URL('./skills/', import.meta.url))
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/

function unquote(value) {
  const raw = String(value ?? '').trim()
  if (raw.startsWith('"') && raw.endsWith('"')) {
    try {
      return JSON.parse(raw)
    } catch {
      return raw.slice(1, -1)
    }
  }
  if (raw.startsWith("'") && raw.endsWith("'")) {
    return raw.slice(1, -1).replace(/''/g, "'")
  }
  return raw
}

function field(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:[ \\t]*(.*)$`, 'm'))
  return match ? unquote(match[1]) : ''
}

function markdownFiles(directory, prefix = '') {
  const rows = []
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const relPath = prefix ? `${prefix}/${entry.name}` : entry.name
    if (entry.isDirectory()) {
      rows.push(...markdownFiles(`${directory}/${entry.name}`, relPath))
    } else if (entry.isFile() && entry.name !== 'SKILL.md' && entry.name.endsWith('.md')) {
      rows.push(relPath)
    }
  }
  return rows.sort()
}

export function loadSkills(root = SKILLS_ROOT) {
  const skills = []
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const skillDir = `${root}${entry.name}`
    const document = readFileSync(`${skillDir}/SKILL.md`, 'utf8')
    const match = document.match(FRONTMATTER)
    if (!match) throw new Error(`SKILL.md frontmatter is missing: ${entry.name}`)
    const frontmatter = match[1]
    let body = document.slice(match[0].length).trimEnd()
    for (const relPath of markdownFiles(skillDir)) {
      const reference = readFileSync(`${skillDir}/${relPath}`, 'utf8').trimEnd()
      if (!reference) continue
      body += `\n\n---\n\n## Bundled reference: ${relPath}\n\n${reference}`
    }
    skills.push({
      name: field(frontmatter, 'name') || entry.name,
      description: field(frontmatter, 'description'),
      body,
    })
  }
  skillOrder(skills)
  return skills
}

function skillOrder(skills) {
  skills.sort((a, b) => a.name.localeCompare(b.name))
}

const bundledSkills = loadSkills()

export const main = {
  inject: ['skills'],
  apply(ctx) {
    for (const skill of bundledSkills) ctx.skills.register(skill)
  },
}
