import type { CollectionItem } from '../build/collections'
import type { Area } from './areas'
import type { Labs, Stage } from './model'
import { KIND_LABELS } from './model'

// One reverse-chronological list of projects and notes for the home page.
// A note is dated when it was written; a project by when the work last
// changed (`updated`). Projects without a date go last, in their usual order.

export type FeedItem = {
  type: 'project' | 'note'
  slug: string
  href: string // site path, before the base path is applied
  title: string
  summary: string
  label: string // "Note", or the project's kind
  date?: string // YYYY-MM-DD
  stage?: Stage
  area?: { slug: string; title: string }
}

export function buildFeed(labs: Labs, areas: CollectionItem<Area>[]): FeedItem[] {
  const areaOf = new Map<string, { slug: string; title: string }>()
  for (const a of areas) for (const p of a.data.projects) areaOf.set(p, { slug: a.slug, title: a.data.title })

  const items: FeedItem[] = [
    ...labs.projects.map((p) => ({
      type: 'project' as const,
      slug: p.slug,
      href: `/projects/${p.slug}/`,
      title: p.data.title,
      summary: p.data.summary,
      label: KIND_LABELS[p.data.kind],
      date: p.data.updated,
      stage: p.data.stage,
      area: areaOf.get(p.slug),
    })),
    ...labs.notes.map((n) => ({
      type: 'note' as const,
      slug: n.slug,
      href: `/notes/${n.slug}/`,
      title: n.data.title,
      summary: n.data.summary,
      label: 'Note',
      date: n.data.date,
      // A note sits in the area of the first project it names.
      area: n.data.projects.map((p) => areaOf.get(p)).find(Boolean),
    })),
  ]
  // Stable sort: newest first; undated items keep their existing order at the end.
  return items
    .map((item, i) => ({ item, i }))
    .sort((a, b) => {
      const da = a.item.date ?? ''
      const db = b.item.date ?? ''
      if (da !== db) return db.localeCompare(da)
      return a.i - b.i
    })
    .map(({ item }) => item)
}
