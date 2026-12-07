import { describe, test, expect } from 'bun:test'
import { renderToHtml } from '../../src/build/render'
import { QuestionPage } from '../../src/pages/questions/question'
import { QuestionsIndex } from '../../src/pages/questions/index'
import type { Labs } from '../../src/labs/model'
import type { Question } from '../../src/labs/questions'
import type { CollectionItem } from '../../src/build/collections'

const config = { basePath: '/', buildTime: '2026-05-01T12:00:00Z' }

const labs: Labs = {
  projects: [
    {
      slug: 'iml',
      body: '',
      data: { title: 'IML', summary: 'A spec.', kind: 'spec', stage: 'experiment', people: [], links: [], order: 1, draft: false },
    },
  ],
  notes: [
    {
      slug: '2026-11-flexcars',
      body: '',
      data: { title: 'FlexCARS', date: '2026-11-12', summary: 'A note.', status: 'exploring', people: [], projects: [], draft: false },
    },
  ],
}

const question: CollectionItem<Question> = {
  slug: 'ai',
  body: 'One approach looks promising.',
  data: {
    question: 'Can we limit an AI assistant to the screens and data we give it?',
    summary: 'Why it matters.',
    order: 1,
    projects: ['iml'],
    notes: ['2026-11-flexcars'],
  },
}

describe('QuestionPage', () => {
  test('renders the question as the only h1, with its summary and no status', async () => {
    const html = await renderToHtml(<QuestionPage question={question} trials={[]} labs={labs} config={config} />)
    expect(html).toMatch(/<h1[^>]*>Can we limit an AI assistant to the screens and data we give it\?<\/h1>/)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('Why it matters.')
    expect(html).not.toContain('data-status')
  })

  test('renders the body under So far, then trials, notes and projects', async () => {
    const html = await renderToHtml(<QuestionPage question={question} trials={[]} labs={labs} config={config} />)
    expect(html.indexOf('>Trials</h2>')).toBeGreaterThan(html.indexOf('>So far</h2>'))
    expect(html.indexOf('>Notes</h2>')).toBeGreaterThan(html.indexOf('>Trials</h2>'))
    const soFar = html.indexOf('>So far</h2>')
    const tried = html.indexOf('>Notes</h2>')
    const cameOut = html.indexOf('>Projects</h2>')
    expect(soFar).toBeGreaterThan(-1)
    expect(tried).toBeGreaterThan(soFar)
    expect(cameOut).toBeGreaterThan(tried)
    expect(html).toContain('One approach looks promising.')
    expect(html.indexOf('href="/notes/2026-11-flexcars/"')).toBeGreaterThan(tried)
    expect(html.indexOf('href="/projects/iml/"')).toBeGreaterThan(cameOut)
  })

  test('omits So far, notes and projects when empty, and says there are no trials', async () => {
    const empty = { ...question, body: '', data: { ...question.data, projects: [], notes: [] } }
    const html = await renderToHtml(<QuestionPage question={empty} trials={[]} labs={labs} config={config} />)
    expect(html).not.toContain('>So far</h2>')
    expect(html).toContain('No trials yet.')
    expect(html).not.toContain('>Notes</h2>')
    expect(html).not.toContain('>Projects</h2>')
  })
})

describe('QuestionsIndex', () => {
  test('lists every question with a link to its page', async () => {
    const html = await renderToHtml(<QuestionsIndex questions={[question]} labs={labs} config={config} />)
    expect(html).toMatch(/<h1[^>]*>Questions<\/h1>/)
    expect(html).toContain('href="/questions/ai/"')
    expect(html).toContain('href="/projects/iml/"')
  })
})
