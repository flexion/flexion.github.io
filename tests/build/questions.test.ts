import { describe, test, expect } from 'bun:test'
import { join } from 'node:path'
import { loadLabs } from '../../src/labs/model'
import { loadQuestions, projectsOf, notesOf } from '../../src/labs/questions'
import { allRoutes } from '../../src/build/routes'

const FIXTURES = join(import.meta.dir, '..', 'fixtures', 'questions')

describe('loadQuestions', () => {
  test('loads questions sorted by order, with their fields', async () => {
    const root = join(FIXTURES, 'ok')
    const questions = await loadQuestions(root, await loadLabs(root))
    expect(questions.map((q) => q.slug)).toEqual(['sooner', 'later'])
    expect(questions[0].data).toEqual({
      question: 'Asked first?',
      summary: 'Why it matters.',
      order: 1,
      projects: ['thing'],
      notes: ['2026-01-tried'],
    })
    expect(questions[0].body).toBe('What we think so far.')
    expect(questions[1].data.projects).toEqual([])
    expect(questions[1].body).toBe('')
  })

  test('resolves the projects and notes a question names', async () => {
    const root = join(FIXTURES, 'ok')
    const labs = await loadLabs(root)
    const [q] = await loadQuestions(root, labs)
    expect(projectsOf(q.data, labs).map((p) => p.slug)).toEqual(['thing'])
    expect(notesOf(q.data, labs).map((n) => n.slug)).toEqual(['2026-01-tried'])
  })

  test('fails when a question names a project that does not exist', async () => {
    await expect(loadQuestions(join(FIXTURES, 'broken'), { projects: [], notes: [] })).rejects.toThrow(
      'content/questions/x.md: "projects" names unknown project "missing-project"',
    )
  })

  test('fails when a question names a note that does not exist', async () => {
    const labs = await loadLabs(join(FIXTURES, 'ok'))
    const root = join(FIXTURES, 'broken')
    const withProject = { ...labs, projects: [{ ...labs.projects[0], slug: 'missing-project' }] }
    await expect(loadQuestions(root, withProject)).rejects.toThrow(
      'content/questions/x.md: "notes" names unknown note "missing-note"',
    )
  })

  test('adds index routes and a route for every question', async () => {
    const root = join(FIXTURES, 'ok')
    const labs = await loadLabs(root)
    const paths = allRoutes([], labs, await loadQuestions(root, labs)).map((r) => r.path)
    expect(paths).toContain('/questions/')
    expect(paths).toContain('/notes/')
    expect(paths).toContain('/projects/')
    expect(paths).toContain('/questions/sooner/')
    expect(paths).toContain('/questions/later/')
  })
})

describe('content/questions', () => {
  test('every question in the site loads and its references resolve', async () => {
    const root = process.cwd()
    const questions = await loadQuestions(root, await loadLabs(root))
    expect(questions.map((q) => q.slug)).toEqual(['building-forms-without-code', 'texting-in-their-language', 'reading-real-uploads', 'asking-for-a-dashboard'])
  })
})
