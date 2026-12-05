import { describe, test, expect } from 'bun:test'
import { join } from 'node:path'
import { loadLabs } from '../../src/labs/model'
import { allRoutes } from '../../src/build/routes'

const FIXTURES = join(import.meta.dir, '..', 'fixtures', 'labs')

describe('loadLabs', () => {
  test('loads projects and notes, newest note first', async () => {
    const labs = await loadLabs(join(FIXTURES, 'ok'))
    expect(labs.projects.map((p) => p.slug)).toEqual(['thing'])
    expect(labs.projects[0].data).toMatchObject({ kind: 'tool', stage: 'experiment', people: ['octocat'], draft: false })
    expect(labs.notes.map((n) => n.slug)).toEqual(['2026-02-new', '2026-01-old'])
  })

  test('fails when a note names a project that does not exist', async () => {
    await expect(loadLabs(join(FIXTURES, 'broken'))).rejects.toThrow(
      'content/notes/2026-01-x.md: "projects" names unknown project "missing"',
    )
  })

  test('adds a route for every project and note', async () => {
    const labs = await loadLabs(join(FIXTURES, 'ok'))
    const paths = allRoutes([], labs).map((r) => r.path)
    expect(paths).toContain('/projects/thing/')
    expect(paths).toContain('/notes/2026-02-new/')
  })
})
