import { describe, test, expect } from 'bun:test'
import { join } from 'node:path'
import { loadLabs } from '../../src/labs/model'
import { loadAreas, projectsOf, notesOf, projectsWithoutArea } from '../../src/labs/areas'
import { allRoutes } from '../../src/build/routes'

const FIXTURES = join(import.meta.dir, '..', 'fixtures', 'areas')

async function load(name: string) {
  const root = join(FIXTURES, name)
  const labs = await loadLabs(root)
  return { labs, areas: await loadAreas(root, labs.projects.map((p) => p.slug)) }
}

describe('loadAreas', () => {
  test('loads areas sorted by order, with their fields and body', async () => {
    const { areas } = await load('ok')
    expect(areas.map((a) => a.slug)).toEqual(['first', 'second'])
    expect(areas[0].data).toEqual({ title: 'First', summary: 'An area.', order: 1, projects: ['alpha'] })
    expect(areas[0].body).toBe('What this area is about.')
    expect(areas[1].body).toBe('')
  })

  test('fails when an area names a project that does not exist', async () => {
    await expect(load('broken')).rejects.toThrow('content/areas/first.md: "projects" names unknown project "missing"')
  })

  test('fails when a project is in two areas', async () => {
    await expect(load('duplicate')).rejects.toThrow('project "alpha" is already in area "first"')
  })

  test('a missing areas folder is no areas', async () => {
    expect(await loadAreas(join(import.meta.dir, '..', 'fixtures', 'labs', 'ok'), ['thing'])).toEqual([])
  })
})

describe('area helpers', () => {
  test('projectsOf keeps the area order; notesOf finds notes naming its projects', async () => {
    const { labs, areas } = await load('ok')
    expect(projectsOf(areas[1], labs).map((p) => p.slug)).toEqual(['beta'])
    expect(notesOf(areas[0], labs)).toEqual([])
    expect(notesOf(areas[1], labs).map((n) => n.slug)).toEqual(['2026-01-n'])
    expect(projectsWithoutArea(areas, labs)).toEqual([])
    expect(projectsWithoutArea([areas[0]], labs).map((p) => p.slug)).toEqual(['beta'])
  })

  test('adds a route for every area and the two indexes', async () => {
    const { labs, areas } = await load('ok')
    const paths = allRoutes([], labs, areas).map((r) => r.path)
    expect(paths).toContain('/areas/first/')
    expect(paths).toContain('/areas/second/')
    expect(paths).toContain('/projects/')
    expect(paths).toContain('/notes/')
  })
})
