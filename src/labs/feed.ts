import type { CollectionItem } from '../build/collections'
import type { Question } from './questions'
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
  question?: { slug: string; text: string }
}

export function buildFeed(labs: Labs, questions: CollectionItem<Question>[]): FeedItem[] {
  const ref = (q: CollectionItem<Question>) => ({ slug: q.slug, text: q.data.question })
  const questionOfProject = (slug: string) => questions.find((q) => q.data.projects.includes(slug))
  const questionOfNote = (slug: string, projects: string[]) =>
    questions.find((q) => q.data.notes.includes(slug)) ??
    projects.map(questionOfProject).find(Boolean)

  const items: FeedItem[] = [
    ...labs.projects.map((p) => {
      const q = questionOfProject(p.slug)
      return {
        type: 'project' as const,
        slug: p.slug,
        href: `/projects/${p.slug}/`,
        title: p.data.title,
        summary: p.data.summary,
        label: KIND_LABELS[p.data.kind],
        date: p.data.updated,
        stage: p.data.stage,
        question: q ? ref(q) : undefined,
      }
    }),
    ...labs.notes.map((n) => {
      const q = questionOfNote(n.slug, n.data.projects)
      return {
        type: 'note' as const,
        slug: n.slug,
        href: `/notes/${n.slug}/`,
        title: n.data.title,
        summary: n.data.summary,
        label: 'Note',
        date: n.data.date,
        question: q ? ref(q) : undefined,
      }
    }),
  ]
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
