/* ===========================================================================
   THE RULES AS TEXT
   Writes rules/: every page's rules as plain Markdown, for an AI or an editor
   to read without opening the site. Generated from the same specs the pages
   render, so the two cannot disagree. Never edit rules/ by hand.

   Run by `npm run build`, after the SSR bundle. Phansora's own design sheets
   are left out: they are that product's theme, not rules for every project.
   ======================================================================== */

import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'rules')
const SERVER_OUT = path.resolve(ROOT, process.env.SSR_OUT_DIR || 'dist-server')
const { NAV, loadSpec } = await import(path.join(SERVER_OUT, 'entry-server.js'))

/** Read for every screen, in this order; their headlines go in the index. */
const CORE = [
  'building-a-page',
  'choosing',
  'overflow',
  'spacing',
  'visual-hierarchy',
  'writing',
  'design-review',
]
const SKIP_SECTIONS = new Set(['design-sheets'])

const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ')
const table = (cols, rows) =>
  [cols, cols.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n')
const list = (items) => items.map((i) => `- ${i}`).join('\n')

function pageText(page, spec) {
  const out = [`# ${page.title}`, spec.meta.tagline]
  const add = (heading, body) => body && out.push(`## ${heading}`, body)
  if (page.aliases?.length) out.push(`Also called: ${page.aliases.join(', ')}.`)

  for (const t of spec.tables ?? []) {
    add(t.title, [t.description, table(t.columns, t.rows)].filter(Boolean).join('\n\n'))
  }
  if (spec.sizes?.length) {
    const cols = [
      ['name', 'Size'], ['height', 'Height'], ['padding', 'Padding'], ['radius', 'Radius'],
      ['icon', 'Icon'], ['gap', 'Gap'], ['type', 'Type'], ['minWidth', 'Min width'],
      ['maxWidth', 'Max width'], ['touch', 'Touch'], ['use', 'Use'],
    ].filter(([k]) => spec.sizes.some((r) => r[k]))
    add('Sizes', table(cols.map((c) => c[1]), spec.sizes.map((r) => cols.map(([k]) => r[k] ?? '—'))))
  }
  if (spec.anatomy?.parts?.length) {
    add('Parts', list(spec.anatomy.parts.map((p) => `**${p.label}**${p.value ? ` (${p.value})` : ''}: ${p.note}`)))
  }
  if (spec.do?.length) add('Do', list(spec.do.map((g) => `**${g.title}.** ${g.why}`)))
  if (spec.dont?.length) add('Don’t', list(spec.dont.map((g) => `**${g.title}.** ${g.why}`)))
  const a = spec.a11y
  if (a) {
    add('Accessibility', list([
      ...a.contrast,
      ...a.keyboard.map((k) => `Key ${k.keys}: ${k.does}`),
      ...a.aria.map((r) => `\`${r.attr}\` on ${r.on}: ${r.note}`),
      a.focus && `Focus: ${a.focus}`,
      ...a.screenReader,
      a.touch && `Touch: ${a.touch}`,
    ].filter(Boolean)))
  }
  const n = spec.notes
  if (n) add('Notes', list([...(n.mistakes ?? []), ...(n.tips ?? []), ...(n.performance ?? [])]))
  if (spec.sources?.length) add('Sources', list(spec.sources.map((s) => `[${s.name}](${s.url})`)))
  return `${out.filter(Boolean).join('\n\n')}\n`
}

const sections = []
const specs = new Map()
for (const section of NAV) {
  if (SKIP_SECTIONS.has(section.id)) continue
  const pages = []
  for (const page of section.groups?.flatMap((g) => g.pages) ?? section.pages ?? []) {
    const spec = await loadSpec(page.id)
    if (!spec) continue
    specs.set(page.id, { page, spec })
    pages.push(page)
  }
  sections.push({ title: section.title, pages })
}
for (const id of CORE) if (!specs.has(id)) throw new Error(`rules: no page called ${id}`)

const index = [
  '# UI Bible: the rules as text',
  'Generated from the pages at https://ui.skylanex.com by `npm run build`. Never edit by hand.',
  '**How to use it.** For any screen, follow the core rules below and open those pages when a rule needs detail. Then open the page of each component being built or changed. Finish with `design-review.md`.',
  '**What wins.** The owner’s decisions, then the project’s own style guide for its look (colors, fonts, radii), then these rules.',
  '## Core rules',
  ...CORE.map((id) => {
    const { page, spec } = specs.get(id)
    return [
      `### [${page.title}](${id}.md)`,
      spec.do?.length && `Do:\n${list(spec.do.map((g) => g.title))}`,
      spec.dont?.length && `Don’t:\n${list(spec.dont.map((g) => g.title.replace(/^(Do not|Don[’']t) (.)/, (_, _d, c) => c.toUpperCase())))}`,
      spec.tables?.length && `Tables in it: ${spec.tables.map((t) => t.title).join('; ')}.`,
    ].filter(Boolean).join('\n\n')
  }),
  '## Every page',
  ...sections.filter((s) => s.pages.length).map((s) =>
    `### ${s.title}\n\n${list(s.pages.map((p) => `[${p.title}](${p.id}.md): ${p.blurb}${p.aliases?.length ? ` (${p.aliases.join(', ')})` : ''}`))}`),
]

await mkdir(OUT, { recursive: true })
const wanted = new Set(['README.md', ...[...specs.keys()].map((id) => `${id}.md`)])
for (const f of await readdir(OUT)) if (f.endsWith('.md') && !wanted.has(f)) await rm(path.join(OUT, f))
await writeFile(path.join(OUT, 'README.md'), `${index.join('\n\n')}\n`)
for (const [id, { page, spec }] of specs) await writeFile(path.join(OUT, `${id}.md`), pageText(page, spec))
console.log(`rules: ${specs.size} pages and an index`)
