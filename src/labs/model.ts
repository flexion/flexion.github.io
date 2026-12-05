import { loadCollection, assertRefs, refsOf, type CollectionItem, type Fields } from '../build/collections'

// The shared Labs content model used by the preview variants. See docs/labs-content.md.

export const STAGES = ['playground', 'experiment', 'incubating', 'supported', 'retired'] as const
export type Stage = (typeof STAGES)[number]

export const KINDS = ['product', 'tool', 'spec', 'pattern'] as const
export type Kind = (typeof KINDS)[number]

export const NOTE_STATUSES = ['exploring', 'paused', 'concluded'] as const
export type NoteStatus = (typeof NOTE_STATUSES)[number]

export type LabLink = { label: string; url: string; kind: 'demo' | 'repo' | 'case-study' | 'doc' }

// Something durable people can use or read.
export type Project = {
  title: string
  summary: string
  kind: Kind
  stage: Stage
  people: string[] // GitHub logins
  links: LabLink[]
  origin?: string // where it came from, one sentence
  updated?: string // YYYY-MM-DD: when the work last changed (for a repository, its last push)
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
  origin: f.optionalString('origin'),
  updated: f.optionalDate('updated'),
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

export async function loadLabs(rootDir: string): Promise<Labs> {
  const [projects, notes] = await Promise.all([
    loadCollection(rootDir, 'projects', parseProject),
    loadCollection(rootDir, 'notes', parseNote),
  ])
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
