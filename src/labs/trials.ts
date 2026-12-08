import { loadCollection, assertRefs, refsOf, type CollectionItem, type Fields } from '../build/collections'
import { parsePeriod, type LabLink, type Labs, type Period } from './model'
import type { Question } from './questions'

// v-trials: a trial is one short, time-boxed attempt at a question, for
// someone. Its code may or may not be public; a trial is worth telling either
// way. Longer-running work stays a project, and a trial can point to one.

export const CODE_STATES = ['public', 'not-public'] as const
export type CodeState = (typeof CODE_STATES)[number]

export const CODE_LABELS: Record<CodeState, string> = {
  public: 'Public',
  'not-public': 'Not public',
}

export const SECTORS = ['agency', 'non-profit', 'flexion'] as const
export type Sector = (typeof SECTORS)[number]

// Who a trial was for, as a kind: shown as a tag so the mix is visible at a glance.
export const SECTOR_LABELS: Record<Sector, string> = {
  agency: 'Government agency',
  'non-profit': 'Non-profit',
  flexion: 'Flexion',
}

export type Trial = {
  title: string
  summary: string
  question: string // question slug
  partner: string // who it was for, in plain words
  sector: Sector
  length?: string // "Three weeks"
  period?: Period
  code: CodeState
  projects: string[] // project slugs
  links: LabLink[]
  order: number
}

// Every trial body uses these headings, all of them, in this order.
export const TRIAL_HEADINGS = ['What we built', 'What we learned', 'What happened next']

export function checkTrial(slug: string, body: string): void {
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim())
  if (headings.join('|') !== TRIAL_HEADINGS.join('|')) {
    throw new Error(
      `content/trials/${slug}.md: body needs the headings ${TRIAL_HEADINGS.map((h) => `"## ${h}"`).join(', ')}, in that order (found ${headings.length ? headings.map((h) => `"${h}"`).join(', ') : 'none'})`,
    )
  }
}

const LINK_KINDS = ['demo', 'repo', 'case-study', 'doc'] as const

export const parseTrial = (f: Fields): Trial => ({
  title: f.string('title'),
  summary: f.string('summary'),
  question: f.string('question'),
  partner: f.string('for'),
  sector: f.oneOf('sector', SECTORS),
  length: f.optionalString('length'),
  period: parsePeriod(f, 'period'),
  code: f.oneOf('code', CODE_STATES),
  projects: f.stringList('projects'),
  links: f.list('links', (l) => ({ label: l.string('label'), url: l.string('url'), kind: l.oneOf('kind', LINK_KINDS) })),
  order: f.number('order', 999),
})

// Loads content/trials/, sorted by `order`. Fails the build if a trial names a
// question or project that does not exist, or its body strays from the headings.
export async function loadTrials(
  rootDir: string,
  labs: Labs,
  questions: CollectionItem<Question>[],
): Promise<CollectionItem<Trial>[]> {
  const trials = await loadCollection(rootDir, 'trials', parseTrial)
  trials.sort((a, b) => a.data.order - b.data.order || a.slug.localeCompare(b.slug))
  assertRefs(refsOf('trials', trials, 'question', (d) => [d.question]), questions.map((q) => q.slug), 'question')
  assertRefs(refsOf('trials', trials, 'projects', (d) => d.projects), labs.projects.map((p) => p.slug), 'project')
  for (const t of trials) checkTrial(t.slug, t.body)
  return trials
}

export const trialsFor = (questionSlug: string, trials: CollectionItem<Trial>[]) =>
  trials.filter((t) => t.data.question === questionSlug)
