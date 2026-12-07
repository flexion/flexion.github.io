import type { Catalog } from '../catalog/types'
import type { Labs } from '../labs/model'
import type { Question } from '../labs/questions'
import type { Trial } from '../labs/trials'
import type { CollectionItem } from './collections'

export type Route = {
  path: string // always starts with "/" and ends with "/"
  view:
    | 'home'
    | 'work-index'
    | 'work-detail'
    | 'health'
    | 'commitment'
    | 'design-system'
    | 'project'
    | 'note'
    | 'questions-index'
    | 'question'
    | 'notes-index'
    | 'projects-index'
    | 'trials-index'
    | 'trial'
  slug?: string
}

export function allRoutes(
  catalog: Catalog,
  labs: Labs = { projects: [], notes: [] },
  questions: CollectionItem<Question>[] = [],
  trials: CollectionItem<Trial>[] = [],
): Route[] {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const _catalog = catalog
  const routes: Route[] = [
    { path: '/', view: 'home' },
    // Work directory is disabled until approved content is ready.
    // Uncomment to restore the public catalog, detail pages, and health page.
    // { path: '/work/', view: 'work-index' },
    // { path: '/work/health/', view: 'health' },
    { path: '/commitment/', view: 'commitment' },
    { path: '/design-system/', view: 'design-system' },
  ]
  // for (const entry of catalog) {
  //   if (entry.hidden) continue
  //   routes.push({ path: `/work/${entry.name}/`, view: 'work-detail', slug: entry.name })
  // }
  routes.push(
    { path: '/questions/', view: 'questions-index' },
    { path: '/trials/', view: 'trials-index' },
    { path: '/notes/', view: 'notes-index' },
    { path: '/projects/', view: 'projects-index' },
  )
  for (const q of questions) routes.push({ path: `/questions/${q.slug}/`, view: 'question', slug: q.slug })
  for (const t of trials) routes.push({ path: `/trials/${t.slug}/`, view: 'trial', slug: t.slug })
  for (const p of labs.projects) routes.push({ path: `/projects/${p.slug}/`, view: 'project', slug: p.slug })
  for (const n of labs.notes) routes.push({ path: `/notes/${n.slug}/`, view: 'note', slug: n.slug })
  return routes
}
