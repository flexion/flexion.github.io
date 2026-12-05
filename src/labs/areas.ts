import { loadCollection, assertRefs, refsOf, type CollectionItem, type Fields } from '../build/collections'
import type { Labs, Project } from './model'

// Areas group Labs projects by the kind of work they come from. This is the
// v-workbench variant's own collection; see docs/labs-content.md.

export type Area = {
  title: string
  summary: string
  order: number
  projects: string[] // project slugs, in the order they are shown
}

export const parseArea = (f: Fields): Area => ({
  title: f.string('title'),
  summary: f.string('summary'),
  order: f.number('order', 999),
  projects: f.stringList('projects'),
})

// Loads content/areas/, sorted by order. Fails the build if an area names a
// project that does not exist, or if a project is listed in more than one area.
export async function loadAreas(rootDir: string, projectSlugs: string[]): Promise<CollectionItem<Area>[]> {
  const areas = await loadCollection(rootDir, 'areas', parseArea)
  areas.sort((a, b) => a.data.order - b.data.order || a.slug.localeCompare(b.slug))
  assertRefs(refsOf('areas', areas, 'projects', (d) => d.projects), projectSlugs, 'project')

  const seen = new Map<string, string>()
  for (const area of areas) {
    for (const slug of area.data.projects) {
      const first = seen.get(slug)
      if (first) {
        throw new Error(`content/areas/${area.slug}.md: project "${slug}" is already in area "${first}"`)
      }
      seen.set(slug, area.slug)
    }
  }
  return areas
}

// The area's projects, in the area's own order.
export function projectsOf(area: CollectionItem<Area>, labs: Labs): CollectionItem<Project>[] {
  return area.data.projects.map((slug) => labs.projects.find((p) => p.slug === slug)!).filter(Boolean)
}

// Projects that no area lists, in the projects' own order.
export function projectsWithoutArea(areas: CollectionItem<Area>[], labs: Labs): CollectionItem<Project>[] {
  const listed = new Set(areas.flatMap((a) => a.data.projects))
  return labs.projects.filter((p) => !listed.has(p.slug))
}

// Notes that name any of the area's projects, newest first (as labs.notes is).
export function notesOf(area: CollectionItem<Area>, labs: Labs) {
  return labs.notes.filter((n) => n.data.projects.some((slug) => area.data.projects.includes(slug)))
}
