// Generates architecture/doc/CATALOG.md (Markdown tables) from a LikeC4 JSON export.
// Usage: node catalog.mjs <model.json> <CATALOG.md>
// Run through Gradle: ./gradlew likec4Catalog
import { readFileSync, writeFileSync } from 'node:fs'

const [input, output] = process.argv.slice(2)
if (!input || !output) {
  console.error('usage: node catalog.mjs <model.json> <CATALOG.md>')
  process.exit(2)
}
const model = JSON.parse(readFileSync(input, 'utf8'))
const elements = Object.values(model.elements)
const byId = new Map(elements.map(e => [e.id, e]))
const relations = Object.values(model.relations)
const views = Object.values(model.views)

// ---- helpers -----------------------------------------------------------
const cell = s => String(s ?? '').replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim()
const text = d => (d == null ? '' : typeof d === 'string' ? d : d.txt ?? d.md ?? '')
const parent = id => (id.includes('.') ? id.slice(0, id.lastIndexOf('.')) : null)
const children = id => elements.filter(e => parent(e.id) === id)
const title = id => byId.get(id)?.title ?? id
// components are qualified with their container: 'Payments Service › Outbox Relay'
const displayName = id => {
  const e = byId.get(id)
  if (!e) return id
  return e.kind === 'component' ? `${title(parent(id))} › ${e.title}` : e.title
}
const byTitle = (a, b) => a.title.localeCompare(b.title)
const tags = e => (e.tags ?? []).map(t => `#${t}`).join(' ')
const code = s => '`' + s + '`'

// "[Container: Java 21 / Spring Boot]" -> { type: 'Container', tech: 'Java 21 / Spring Boot' }
const splitTech = t => {
  const m = /^\[([^:\]]+)(?::\s*([^\]]*))?\]$/.exec((t ?? '').trim())
  return m ? { type: m[1].trim(), tech: (m[2] ?? '').trim() } : { type: '', tech: t ?? '' }
}

const table = (headers, rows) =>
  rows.length === 0
    ? '_None._\n'
    : [
        `| ${headers.join(' | ')} |`,
        `| ${headers.map(() => '---').join(' | ')} |`,
        ...rows.map(r => `| ${r.map(cell).join(' | ')} |`),
      ].join('\n') + '\n'

const elementRows = list =>
  list.map(e => {
    const { type, tech } = splitTech(e.technology)
    return [`**${e.title}**`, e.notation ?? type ?? e.kind, tech, text(e.description), tags(e), code(e.id)]
  })
const ELEMENT_HEADERS = ['Name', 'C4 type', 'Technology', 'Description', 'Tags', 'ID']

// domain (or top-level element) an element belongs to, for grouping relationships
const domainOf = id => {
  for (let p = id; p; p = parent(p)) if (byId.get(p)?.kind === 'domain') return p
  let top = id
  while (parent(top)) top = parent(top)
  return top
}

// ---- document ------------------------------------------------------------
const out = []
const counts = kind => elements.filter(e => kind(e)).length
out.push(
  '# LikeC4 model catalogue',
  '',
  '> Generated from the LikeC4 model in this folder by `./gradlew likec4Catalog`. Do not edit by hand:',
  '> change the `.c4` files and regenerate.',
  '',
  table(
    ['Item', 'Count'],
    [
      ['People', counts(e => ['person', 'staff'].includes(e.kind))],
      ['External systems', counts(e => e.kind === 'externalSystem')],
      ['Domains (bounded contexts)', counts(e => e.kind === 'domain')],
      ['Containers (incl. data stores)', counts(e => byId.get(parent(e.id) ?? '')?.kind === 'domain')],
      ['Components', counts(e => e.kind === 'component')],
      ['Relationships', relations.length],
      ['Views', views.length],
    ],
  ),
)

// Views. LikeC4 stores the navigator folder as a title prefix: "Folder / Sub-folder / View title".
const VIEW_RANK = { L1: 1, L2: 2, L3: 3, Dynamic: 4, Deployment: 5 }
const splitTitle = v => {
  const parts = (v.title ?? v.id).split(' / ')
  return { folder: parts.slice(0, -1).join(' / '), name: parts.at(-1) }
}
const viewType = v =>
  v._type === 'dynamic' ? 'Dynamic' : v._type === 'deployment' ? 'Deployment' : (/^(L\d)/.exec(v.title ?? '')?.[1] ?? 'Element')
out.push(
  '## Views',
  '',
  table(
    ['View ID', 'Level', 'Folder', 'Title', 'Nodes', 'Edges', 'Source'],
    [...views]
      .sort((a, b) => (VIEW_RANK[viewType(a)] ?? 9) - (VIEW_RANK[viewType(b)] ?? 9))
      .map(v => {
        const { folder, name } = splitTitle(v)
        return [code(v.id), viewType(v), folder || '(top level)', name, v.nodes?.length ?? 0, v.edges?.length ?? 0, v.sourcePath ?? '']
      }),
  ),
)

// People
out.push('## People', '', table(ELEMENT_HEADERS, elementRows(elements.filter(e => ['person', 'staff'].includes(e.kind)))))

// External systems (with their nested systems)
const externals = elements
  .filter(e => e.kind === 'externalSystem' && !parent(e.id))
  .flatMap(e => [e, ...children(e.id).sort(byTitle).map(c => ({ ...c, title: `↳ ${c.title}` }))])
out.push('## External systems', '', table(ELEMENT_HEADERS, elementRows(externals)))

// Systems and domains
for (const sys of elements.filter(e => e.kind === 'system')) {
  out.push(`## ${sys.title}`, '', text(sys.description), '')
  out.push(
    table(
      ['Domain', 'Description', 'Containers', 'ID'],
      children(sys.id)
        .filter(d => d.kind === 'domain')
        .map(d => [`**${d.title}**`, text(d.description), children(d.id).length, code(d.id)]),
    ),
  )
  for (const dom of children(sys.id).filter(d => d.kind === 'domain')) {
    out.push(`### Containers: ${dom.title}`, '', table(ELEMENT_HEADERS, elementRows(children(dom.id).sort(byTitle))))
  }
}

// Components
const withComponents = elements.filter(e => children(e.id).some(c => c.kind === 'component'))
if (withComponents.length) {
  out.push('## Components', '')
  for (const c of withComponents) {
    out.push(`### ${c.title}`, '', table(ELEMENT_HEADERS, elementRows(children(c.id))))
  }
}

// Relationships, grouped by the source's domain
out.push(
  '## Relationships',
  '',
  'Grouped by the domain of the source element. **Style**: `sync` = request / response; `async` = Kafka event via transactional outbox.',
  '',
)
const groups = new Map()
for (const r of relations) {
  const key = domainOf(r.source.model)
  if (!groups.has(key)) groups.set(key, [])
  groups.get(key).push(r)
}
const order = [...groups.keys()].sort((a, b) => elements.findIndex(e => e.id === a) - elements.findIndex(e => e.id === b))
for (const key of order) {
  out.push(
    `### From ${title(key)}`,
    '',
    table(
      ['From', 'To', 'Description', 'Technology', 'Style'],
      groups
        .get(key)
        .sort((a, b) =>
          displayName(a.source.model).localeCompare(displayName(b.source.model)) ||
          displayName(a.target.model).localeCompare(displayName(b.target.model)))
        .map(r => [
        displayName(r.source.model),
        displayName(r.target.model),
        r.title ?? '',
        r.technology ?? '',
        r.kind ?? 'sync',
      ]),
    ),
  )
}

writeFileSync(output, out.join('\n'))
console.log(`wrote ${output}: ${elements.length} elements, ${relations.length} relationships, ${views.length} views`)
