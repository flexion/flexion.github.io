import { describe, test, expect } from 'bun:test'
import { renderToHtml } from '../../src/build/render'
import { Home } from '../../src/pages/home'
import type { Labs, Note, Project } from '../../src/labs/model'
import type { Question } from '../../src/labs/questions'
import type { Trial } from '../../src/labs/trials'
import type { CollectionItem } from '../../src/build/collections'

const config = { basePath: '/', buildTime: '2026-05-01T12:00:00Z' }

const learnMore = {
  commitment: 'Flexion is open by default.',
  about: 'We help organizations stay future-ready.',
}

const project = (slug: string, title: string, stage: Project['stage'], period?: string): CollectionItem<Project> => ({
  slug,
  body: '',
  data: { title, summary: `${title} summary.`, kind: 'tool', stage, people: [], links: [], order: 1, period: period ? { from: period, to: period } : undefined, draft: false },
})

const note = (slug: string, date: string): CollectionItem<Note> => ({
  slug,
  body: '',
  data: { title: `Note ${slug}`, date, summary: 'A note.', status: 'exploring', people: [], projects: [], draft: false },
})

const labs: Labs = {
  projects: [project('forms', 'Forms', 'experiment', '2026-02'), project('iml', 'IML', 'experiment')],
  notes: [note('n4', '2026-04-01'), note('n3', '2026-03-01'), note('n2', '2026-02-01'), note('n1', '2026-01-01')],
}

const questions: CollectionItem<Question>[] = [
  {
    slug: 'reaching-people',
    body: '',
    data: {
      question: 'How do we make government forms and text messages easier to use?',
      summary: 'Friendly forms matter.',
      order: 1,
      projects: ['forms'],
      notes: [],
    },
  },
  {
    slug: 'ai',
    body: '',
    data: {
      question: 'Can we limit an AI assistant to the screens and data we give it?',
      summary: 'Making things up is worse than nothing.',
      order: 2,
      projects: ['iml'],
      notes: ['n4'],
    },
  },
]

const trials: CollectionItem<Trial>[] = [
  {
    slug: 'handwriting',
    body: '',
    data: {
      title: 'Reading handwriting',
      summary: 'We read handwritten pages.',
      question: 'ai',
      partner: 'A non-profit',
      sector: 'non-profit',
      length: 'Three weeks',
      code: 'not-public',
      projects: [],
      links: [],
      order: 1,
    },
  },
]

const render = (cfg = config, qs = questions) =>
  renderToHtml(<Home learnMore={learnMore} questions={qs} trials={trials} labs={labs} config={cfg} />)

describe('Home', () => {
  test('renders the site title as the only h1, with a short intro', async () => {
    const html = await render()
    expect(html).toMatch(/<h1[^>]*>Flexion Labs<\/h1>/)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('We build software for government agencies and non-profits.')
  })

  test('shows each question that has trials as a panel, then the rest as a list', async () => {
    const html = await render()
    expect(html).toMatch(/<h2[^>]*>Questions, and what we tried<\/h2>/)
    const b = html.indexOf('href="/questions/ai/"')
    expect(b).toBeGreaterThan(-1)
    const trial = html.indexOf('href="/trials/handwriting/"')
    expect(trial).toBeGreaterThan(b)
    // The question with a trial gets a panel; the one without is listed after.
    expect(html).toContain('class="question-panel"')
    expect(html).toContain('data-sector="non-profit"')
    expect(html).toContain('For A non-profit')
    expect(html).toContain('Code: not public')
    const open = html.indexOf('Also asking, no trials yet')
    expect(open).toBeGreaterThan(trial)
    expect(html.indexOf('href="/questions/reaching-people/"', open)).toBeGreaterThan(open)
  })

  test('links to projects and notes without listing them', async () => {
    const html = await render()
    expect(html).toContain('href="/projects/"')
    expect(html).toContain('href="/notes/"')
    expect(html).not.toContain('class="feed"')
  })

  test('renders the Learn more section with commitment and about teasers', async () => {
    const html = await render()
    expect(html).toContain('Learn more')
    expect(html).toContain('Our open source commitment')
    expect(html).toContain('About Flexion')
    expect(html).toContain('href="/commitment/"')
    expect(html).toContain('href="https://flexion.us/"')
  })

  test('does not render the featured labs or the stats strip', async () => {
    const html = await render()
    expect(html).not.toContain('Featured work')
    expect(html).not.toContain('home-stats')
  })

  test('prefixes internal links with the base path', async () => {
    const html = await render({ ...config, basePath: '/preview/v-questions/' })
    expect(html).toContain('href="/preview/v-questions/questions/ai/"')
    expect(html).toContain('href="/preview/v-questions/trials/handwriting/"')
    expect(html).toContain('href="/preview/v-questions/commitment/"')
    expect(html).not.toMatch(/href="\/(questions|trials|projects|notes|commitment)\//)
  })
})
