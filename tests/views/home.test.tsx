import { describe, test, expect } from 'bun:test'
import { renderToHtml } from '../../src/build/render'
import { Home } from '../../src/pages/home'
import type { Labs, Note, Project } from '../../src/labs/model'
import type { Question } from '../../src/labs/questions'
import type { CollectionItem } from '../../src/build/collections'

const config = { basePath: '/', buildTime: '2026-05-01T12:00:00Z' }

const learnMore = {
  commitment: 'Flexion is open by default.',
  about: 'We help organizations stay future-ready.',
}

const project = (slug: string, title: string, stage: Project['stage']): CollectionItem<Project> => ({
  slug,
  body: '',
  data: { title, summary: `${title} summary.`, kind: 'product', stage, people: [], links: [], order: 1, draft: false },
})

const note = (slug: string, date: string): CollectionItem<Note> => ({
  slug,
  body: '',
  data: { title: `Note ${slug}`, date, summary: 'A note.', status: 'exploring', people: [], projects: [], draft: false },
})

const labs: Labs = {
  projects: [project('forms', 'Forms', 'supported'), project('iml', 'IML', 'experiment')],
  notes: [note('n4', '2026-04-01'), note('n3', '2026-03-01'), note('n2', '2026-02-01'), note('n1', '2026-01-01')],
}

const questions: CollectionItem<Question>[] = [
  {
    slug: 'reaching-people',
    body: '',
    data: {
      question: 'How do we make public services easy to reach?',
      summary: 'Friendly forms matter.',
      status: 'answered-for-now',
      order: 1,
      projects: ['forms'],
      notes: [],
    },
  },
  {
    slug: 'ai',
    body: '',
    data: {
      question: 'Can an AI assistant be held to what it has been told?',
      summary: 'Making things up is worse than nothing.',
      status: 'open',
      order: 2,
      projects: ['iml'],
      notes: ['n4'],
    },
  },
]

const render = (cfg = config, qs = questions) =>
  renderToHtml(<Home learnMore={learnMore} questions={qs} labs={labs} config={cfg} />)

describe('Home', () => {
  test('renders the site title as the only h1, with the hero in plain words', async () => {
    const html = await render()
    expect(html).toMatch(/<h1[^>]*>Flexion Labs<\/h1>/)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('Flexion Labs is where we work on questions in the open.')
    expect(html).toContain('Each page says which.')
  })

  test('renders one block per question, in order, each linking to its page', async () => {
    const html = await render()
    expect(html).toContain("Questions we&#39;re exploring")
    const a = html.indexOf('href="/questions/reaching-people/"')
    const b = html.indexOf('href="/questions/ai/"')
    expect(a).toBeGreaterThan(-1)
    expect(b).toBeGreaterThan(a)
    expect(html).toContain('Friendly forms matter.')
  })

  test('shows each question status', async () => {
    const html = await render()
    expect(html).toContain('Answered for now')
    expect(html).toContain('data-status="open"')
  })

  test('names the projects that answer each question, with their stage', async () => {
    const html = await render()
    expect(html).toContain('href="/projects/forms/"')
    expect(html).toContain('href="/projects/iml/"')
    expect(html).toContain('data-stage="experiment"')
  })

  test('says so when nothing answers a question yet', async () => {
    const html = await render(config, [{ ...questions[0], data: { ...questions[0].data, projects: [] } }])
    expect(html).toContain('Nothing yet.')
  })

  test('shows up to three latest notes, newest first', async () => {
    const html = await render()
    expect(html).toContain('Latest notes')
    expect(html).toContain('href="/notes/n4/"')
    expect(html).toContain('href="/notes/n2/"')
    expect(html).not.toContain('href="/notes/n1/"')
    expect(html.indexOf('href="/notes/n4/"')).toBeLessThan(html.indexOf('href="/notes/n3/"'))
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
    expect(html).toContain('href="/preview/v-questions/projects/forms/"')
    expect(html).toContain('href="/preview/v-questions/notes/n4/"')
    expect(html).toContain('href="/preview/v-questions/commitment/"')
    expect(html).not.toMatch(/href="\/(questions|projects|notes|commitment)\//)
  })
})
