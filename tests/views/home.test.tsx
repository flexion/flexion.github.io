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

const render = (cfg = config, qs = questions) =>
  renderToHtml(<Home learnMore={learnMore} questions={qs} labs={labs} config={cfg} />)

describe('Home', () => {
  test('renders the site title as the only h1, with a short intro', async () => {
    const html = await render()
    expect(html).toMatch(/<h1[^>]*>Flexion Labs<\/h1>/)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('We build software for government agencies.')
  })

  test('lists the questions in order, each linking to its page', async () => {
    const html = await render()
    expect(html).toMatch(/<h2[^>]*>Questions we&#39;re asking<\/h2>/)
    const a = html.indexOf('href="/questions/reaching-people/"')
    const b = html.indexOf('href="/questions/ai/"')
    expect(a).toBeGreaterThan(-1)
    expect(b).toBeGreaterThan(a)
  })

  test('shows projects and notes in one list, newest first, each with its question', async () => {
    const html = await render()
    const feed = html.slice(html.indexOf('class="feed"'))
    const at = (s: string) => feed.indexOf(s)
    // By month: n4 2026-04, n3 03, Forms (period 02) before n2 02, n1 01; IML has no period and comes last.
    const order = ['href="/notes/n4/"', 'href="/notes/n3/"', 'href="/projects/forms/"', 'href="/notes/n2/"', 'href="/notes/n1/"', 'href="/projects/iml/"']
    for (let i = 1; i < order.length; i++) expect(at(order[i - 1])).toBeLessThan(at(order[i]))
    expect(feed).toContain('<time datetime="2026-02">February 2026</time>')
    expect(feed).not.toContain('Updated')
    expect(feed).toContain('data-stage="experiment"')
    // n4 is listed by the AI question; Forms belongs to the forms question.
    expect(feed).toContain('Question: <a href="/questions/ai/">')
    expect(feed).toContain('Question: <a href="/questions/reaching-people/">')
    expect(html).toContain('href="/projects/"')
    expect(html).toContain('href="/notes/"')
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
