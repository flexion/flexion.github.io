import { describe, test, expect } from 'bun:test'
import { join } from 'node:path'
import { loadLabs, checkStory } from '../../src/labs/model'
import { allRoutes } from '../../src/build/routes'

const FIXTURES = join(import.meta.dir, '..', 'fixtures', 'labs')

describe('loadLabs', () => {
  test('loads projects and notes, newest note first', async () => {
    const labs = await loadLabs(join(FIXTURES, 'ok'))
    expect(labs.projects.map((p) => p.slug)).toEqual(['span', 'thing'])
    expect(labs.projects[0].data.period).toEqual({ from: '2025-03', to: '2025-05' })
    expect(labs.projects[1].data).toMatchObject({ kind: 'tool', stage: 'experiment', people: ['octocat'], draft: false })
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

import { formatPeriod } from '../../src/labs/model'

describe('formatPeriod', () => {
  test('a single month, a span within a year, and a span across years', () => {
    expect(formatPeriod({ from: '2026-11', to: '2026-11' })).toBe('November 2026')
    expect(formatPeriod({ from: '2025-03', to: '2025-05' })).toBe('March–May 2025')
    expect(formatPeriod({ from: '2024-06', to: '2026-04' })).toBe('2024–2026')
  })
})

describe('checkStory', () => {
  const body = (...hs: string[]) => hs.map((h) => `## ${h}\n\nText.`).join('\n\n')

  test('accepts the required headings, and the optional ones in order', () => {
    expect(() => checkStory('a', body('What it does', 'Where it stands'))).not.toThrow()
    expect(() => checkStory('a', body('Where it came from', 'What it does', 'What we tried', 'Where it stands'))).not.toThrow()
  })

  test('rejects a missing required heading', () => {
    expect(() => checkStory('a', body('What it does'))).toThrow('missing the "Where it stands" heading')
  })

  test('rejects an unknown heading', () => {
    expect(() => checkStory('a', body('What it does', 'Why it matters', 'Where it stands'))).toThrow('is not one of')
  })

  test('rejects headings out of order or repeated', () => {
    expect(() => checkStory('a', body('Where it stands', 'What it does'))).toThrow('in the order')
    expect(() => checkStory('a', body('What it does', 'What it does', 'Where it stands'))).toThrow('in the order')
  })
})
