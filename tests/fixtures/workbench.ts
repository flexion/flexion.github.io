import type { CollectionItem } from '../../src/build/collections'
import type { Labs, Project, Note } from '../../src/labs/model'
import type { Area } from '../../src/labs/areas'

// In-memory projects, notes and areas for the v-workbench view tests.

const project = (
  slug: string,
  title: string,
  order: number,
  stage: Project['stage'] = 'experiment',
  period?: string,
): CollectionItem<Project> => ({
  slug,
  body: '',
  data: { title, summary: `${title} summary.`, kind: 'tool', stage, people: [], links: [], order, period: period ? { from: period, to: period } : undefined, draft: false },
})

const note = (slug: string, title: string, date: string, projects: string[]): CollectionItem<Note> => ({
  slug,
  body: '',
  data: { title, date, summary: `${title} summary.`, status: 'exploring', people: [], projects, draft: false },
})

export const labs: Labs = {
  projects: [
    { ...project('forms', 'Forms', 1, 'experiment', '2026-10'), data: { ...project('forms', 'Forms', 1, 'experiment', '2026-10').data, state: 'An experiment. Not in use anywhere.', license: 'Apache 2.0' } },
    project('messaging', 'Messaging', 2),
    project('iml', 'IML', 10, 'experiment', '2026-11'),
    project('loose', 'Loose end', 20),
  ],
  notes: [
    note('2026-12-d', 'Fourth note', '2026-12-01', ['iml']),
    note('2026-11-c', 'Third note', '2026-11-20', []),
    note('2026-10-b', 'Second note', '2026-10-01', ['forms']),
    note('2026-09-a', 'First note', '2026-09-01', []),
  ],
}

export const areas: CollectionItem<Area>[] = [
  {
    slug: 'public-services',
    body: 'Body of the **public services** area.',
    data: { title: 'Public sector open source', summary: 'Tools from agency work.', order: 1, projects: ['messaging', 'forms'] },
  },
  {
    slug: 'ai-interaction',
    body: '',
    data: { title: 'AI interaction', summary: 'People and AI models on a screen.', order: 2, projects: ['iml'] },
  },
]

export const learnMore = { commitment: 'Flexion is open by default.', about: 'We help organizations stay future-ready.' }
