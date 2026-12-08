import { describe, test, expect } from 'bun:test'
import { join } from 'node:path'
import { loadLabs } from '../../src/labs/model'
import { loadQuestions } from '../../src/labs/questions'
import { loadTrials, checkTrial, trialsFor } from '../../src/labs/trials'
import { allRoutes } from '../../src/build/routes'

const FIXTURES = join(import.meta.dir, '..', 'fixtures', 'trials')

async function load(name: string) {
  const root = join(FIXTURES, name)
  const labs = await loadLabs(root)
  const questions = await loadQuestions(root, labs)
  return { root, labs, questions }
}

describe('loadTrials', () => {
  test('loads trials with their fields, linked to a question', async () => {
    const { root, labs, questions } = await load('ok')
    const trials = await loadTrials(root, labs, questions)
    expect(trials.map((t) => t.slug)).toEqual(['first'])
    expect(trials[0].data).toEqual({
      title: 'First try',
      summary: 'What we tried.',
      question: 'q',
      partner: 'A non-profit',
      sector: 'non-profit',
      length: 'Three weeks',
      period: undefined,
      code: 'not-public',
      projects: ['thing'],
      links: [{ label: 'Case study', url: 'https://example.com/case', kind: 'case-study' }],
      order: 1,
    })
    expect(trialsFor('q', trials).map((t) => t.slug)).toEqual(['first'])
  })

  test('fails when the body strays from the three headings', async () => {
    const { root, labs, questions } = await load('broken')
    await expect(loadTrials(root, labs, questions)).rejects.toThrow('content/trials/bad.md: body needs the headings')
  })

  test('fails when a trial names a question that does not exist', async () => {
    const { root, labs } = await load('ok')
    await expect(loadTrials(root, labs, [])).rejects.toThrow('"question" names unknown question "q"')
  })

  test('checkTrial accepts the headings in order and rejects them out of order', () => {
    expect(() => checkTrial('x', '## What we built\n\n## What we learned\n\n## What happened next\n')).not.toThrow()
    expect(() => checkTrial('x', '## What we learned\n\n## What we built\n\n## What happened next\n')).toThrow()
  })

  test('adds the trials index and a route for every trial', async () => {
    const { root, labs, questions } = await load('ok')
    const trials = await loadTrials(root, labs, questions)
    const paths = allRoutes([], labs, questions, trials).map((r) => r.path)
    expect(paths).toContain('/trials/')
    expect(paths).toContain('/trials/first/')
  })
})
