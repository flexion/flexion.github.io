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
    question: 'Can an AI assistant be held to what it has been told?',
    summary: 'Why it matters.',
    status: 'open',
    order: 1,
    projects: ['iml'],
    notes: ['2026-11-flexcars'],
  },
}

describe('QuestionPage', () => {
  test('renders the question as the only h1, with summary and status', async () => {
    const html = await renderToHtml(<QuestionPage question={question} labs={labs} config={config} />)
    expect(html).toMatch(/<h1[^>]*>Can an AI assistant be held to what it has been told\?<\/h1>/)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('Why it matters.')
    expect(html).toContain('data-status="open"')
    expect(html).toContain('a settled answer yet')
  })

  test('renders what we think so far, then notes, then projects', async () => {
    const html = await renderToHtml(<QuestionPage question={question} labs={labs} config={config} />)
    const soFar = html.indexOf('What we think so far')
    const tried = html.indexOf('What we&#39;ve tried')
    const cameOut = html.indexOf('What came out of it')
    expect(soFar).toBeGreaterThan(-1)
    expect(tried).toBeGreaterThan(soFar)
    expect(cameOut).toBeGreaterThan(tried)
    expect(html).toContain('One approach looks promising.')
    expect(html.indexOf('href="/notes/2026-11-flexcars/"')).toBeGreaterThan(tried)
    expect(html.indexOf('href="/projects/iml/"')).toBeGreaterThan(cameOut)
  })

  test('omits what we think so far when the body is empty, and says when nothing is named', async () => {
    const empty = { ...question, body: '', data: { ...question.data, projects: [], notes: [] } }
    const html = await renderToHtml(<QuestionPage question={empty} labs={labs} config={config} />)
    expect(html).not.toContain('What we think so far')
    expect(html).toContain('No notes written up yet.')
    expect(html).toContain('Nothing yet.')
  })
})

describe('QuestionsIndex', () => {
  test('lists every question with a link to its page', async () => {
    const html = await renderToHtml(<QuestionsIndex questions={[question]} labs={labs} config={config} />)
    expect(html).toMatch(/<h1[^>]*>Questions we&#39;re exploring<\/h1>/)
    expect(html).toContain('href="/questions/ai/"')
    expect(html).toContain('href="/projects/iml/"')
  })
})
