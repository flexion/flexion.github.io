import { loadCollection, assertRefs, refsOf, type CollectionItem, type Fields } from '../build/collections'

// The shared Labs content model used by the preview variants. See docs/labs-content.md.

export const STAGES = ['playground', 'experiment', 'incubating', 'supported', 'retired'] as const
export type Stage = (typeof STAGES)[number]

export const KINDS = ['product', 'tool', 'spec', 'pattern'] as const
export type Kind = (typeof KINDS)[number]

export const NOTE_STATUSES = ['exploring', 'paused', 'concluded'] as const
export type NoteStatus = (typeof NOTE_STATUSES)[number]

// A coarse span of months: when the bulk of a piece of work was done.
export type Period = { from: string; to: string } // YYYY-MM, from <= to

const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/

// Accepts `period: 2026-11` or `period: { from: 2024-06, to: 2026-04 }`.
export function parsePeriod(f: Fields, field: string): Period | undefined {
  const v = f.raw[field]
  if (v === undefined || v === null) return undefined
  if (typeof v === 'string') {
    if (!MONTH_RE.test(v)) f.fail(field, 'must be a month written YYYY-MM, or { from, to }')
    return { from: v, to: v }
  }
  if (typeof v === 'object' && !Array.isArray(v)) {
    const { from, to } = v as Record<string, unknown>
    if (typeof from !== 'string' || !MONTH_RE.test(from) || typeof to !== 'string' || !MONTH_RE.test(to)) {
      f.fail(field, 'needs from and to, each a month written YYYY-MM')
    }
    if (from > to) f.fail(field, 'from must not be after to')
    return { from, to }
  }
  f.fail(field, 'must be a month written YYYY-MM, or { from, to }')
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

// "November 2026", "March–May 2025", or "2024–2026".
export function formatPeriod(p: Period): string {
  const [fy, fm] = p.from.split('-').map(Number)
  const [ty, tm] = p.to.split('-').map(Number)
  if (p.from === p.to) return `${MONTHS[fm - 1]} ${fy}`
  if (fy === ty) return `${MONTHS[fm - 1]}–${MONTHS[tm - 1]} ${fy}`
  return `${fy}–${ty}`
}

export type LabLink = { label: string; url: string; kind: 'demo' | 'repo' | 'case-study' | 'doc' }

// Something durable people can use or read.
export type Project = {
  title: string
  summary: string
  kind: Kind
  stage: Stage
  people: string[] // GitHub logins
  links: LabLink[]
  period?: Period // when the bulk of the work was done
  order: number
  draft: boolean
}

// A dated write-up: written once, then left as a record.
export type Note = {
  title: string
  date: string // YYYY-MM-DD
  summary: string
  question?: string
  status: NoteStatus
  people: string[]
  projects: string[] // project slugs
  draft: boolean
}

export type Labs = {
  projects: CollectionItem<Project>[]
  notes: CollectionItem<Note>[]
}

const LINK_KINDS = ['demo', 'repo', 'case-study', 'doc'] as const

const parseLink = (f: Fields): LabLink => ({
  label: f.string('label'),
  url: f.string('url'),
  kind: f.oneOf('kind', LINK_KINDS),
})

export const parseProject = (f: Fields): Project => ({
  title: f.string('title'),
  summary: f.string('summary'),
  kind: f.oneOf('kind', KINDS),
  stage: f.oneOf('stage', STAGES),
  people: f.stringList('people'),
  links: f.list('links', parseLink),
  period: parsePeriod(f, 'period'),
  order: f.number('order', 999),
  draft: f.boolean('draft', false),
})

export const parseNote = (f: Fields): Note => ({
  title: f.string('title'),
  date: f.date('date'),
  summary: f.string('summary'),
  question: f.optionalString('question'),
  status: f.oneOf('status', NOTE_STATUSES),
  people: f.stringList('people'),
  projects: f.stringList('projects'),
  draft: f.boolean('draft', false),
})

// v-story: every project body is told under the same headings, in this order.
// "What it does" and "Where it stands" are required; the others are optional.
export const STORY_HEADINGS = ['Where it came from', 'What it does', 'What we tried', 'Where it stands'] as const
const REQUIRED_HEADINGS = ['What it does', 'Where it stands']

export function checkStory(slug: string, body: string): void {
  const found = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim())
  const where = `projects/${slug}.md`
  for (const h of found) {
    if (!(STORY_HEADINGS as readonly string[]).includes(h)) {
      throw new Error(`${where}: heading "${h}" is not one of: ${STORY_HEADINGS.join(', ')}`)
    }
  }
  const order = found.map((h) => STORY_HEADINGS.indexOf(h as (typeof STORY_HEADINGS)[number]))
  for (let i = 1; i < order.length; i++) {
    if (order[i] <= order[i - 1]) throw new Error(`${where}: headings must appear once each, in the order: ${STORY_HEADINGS.join(', ')}`)
  }
  for (const h of REQUIRED_HEADINGS) {
    if (!found.includes(h)) throw new Error(`${where}: missing the "${h}" heading`)
  }
}

export async function loadLabs(rootDir: string): Promise<Labs> {
  const [projects, notes] = await Promise.all([
    loadCollection(rootDir, 'projects', parseProject),
    loadCollection(rootDir, 'notes', parseNote),
  ])
  for (const p of projects) checkStory(p.slug, p.body)
  projects.sort((a, b) => a.data.order - b.data.order || a.slug.localeCompare(b.slug))
  notes.sort((a, b) => b.data.date.localeCompare(a.data.date))
  assertRefs(refsOf('notes', notes, 'projects', (d) => d.projects), projects.map((p) => p.slug), 'project')
  return { projects, notes }
}

export const STAGE_LABELS: Record<Stage, string> = {
  playground: 'Playground',
  experiment: 'Experiment',
  incubating: 'Incubating',
  supported: 'Supported',
  retired: 'Retired',
}

// What each stage promises a reader, shown next to the label.
export const STAGE_PROMISES: Record<Stage, string> = {
  playground: 'A quick try that we expect to throw away.',
  experiment: 'Shared as is, with no promise of updates or support.',
  incubating: 'We are working to make this something people can use.',
  supported: 'We maintain this and answer reported problems.',
  retired: 'No longer maintained, and kept for the record.',
}

export const KIND_LABELS: Record<Kind, string> = {
  product: 'Product',
  tool: 'Tool',
  spec: 'Specification',
  pattern: 'Pattern',
}

export const NOTE_STATUS_LABELS: Record<NoteStatus, string> = {
  exploring: 'Exploring',
  paused: 'Paused',
  concluded: 'Concluded',
}
