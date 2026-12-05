import type { CollectionItem } from '../build/collections'
import type { Question } from './questions'
import type { Labs, Stage } from './model'
import { KIND_LABELS, formatPeriod } from './model'

// One reverse-chronological list of projects and notes for the home page,
// dated coarsely by month. A note is placed by the month it was written; a
// project by the end of its `period`, when the bulk of the work was done.
// Projects without a period go last, in their usual order. At the same month,
// projects come before notes.

export type FeedItem = {
  type: 'project' | 'note'
  slug: string
  href: string // site path, before the base path is applied
  title: string
  summary: string
  label: string // "Note", or the project's kind
  month?: string // YYYY-MM, the sort key
  when?: string // what to show: "November 2026", "2024–2026"…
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
        month: p.data.period?.to,
      when: p.data.period ? formatPeriod(p.data.period) : undefined,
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
        month: n.data.date.slice(0, 7),
      when: formatPeriod({ from: n.data.date.slice(0, 7), to: n.data.date.slice(0, 7) }),
        question: q ? ref(q) : undefined,
      }
    }),
  ]
  return items
    .map((item, i) => ({ item, i }))
    .sort((a, b) => {
      const da = a.item.month ?? ''
      const db = b.item.month ?? ''
      if (da !== db) return db.localeCompare(da)
      return a.i - b.i
    })
    .map(({ item }) => item)
}
