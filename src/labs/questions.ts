import { loadCollection, assertRefs, refsOf, type CollectionItem, type Fields } from '../build/collections'
import type { Labs } from './model'

// Open questions we're exploring. Each one collects the notes (what we tried)
// and projects (what came out of it) that bear on it. See docs/labs-content.md.

export type Question = {
  question: string // the question, in plain words
  summary: string // why it matters to us, one or two sentences
  answer?: string // v-trials: what we can say so far, one or two plain sentences
  order: number
  projects: string[] // project slugs
  notes: string[] // note slugs
}

export const parseQuestion = (f: Fields): Question => ({
  question: f.string('question'),
  summary: f.string('summary'),
  answer: f.optionalString('answer'),
  order: f.number('order', 999),
  projects: f.stringList('projects'),
  notes: f.stringList('notes'),
})

// Loads content/questions/, sorted by `order`, and fails the build if a
// question names a project or note that does not exist.
export async function loadQuestions(rootDir: string, labs: Labs): Promise<CollectionItem<Question>[]> {
  const questions = await loadCollection(rootDir, 'questions', parseQuestion)
  questions.sort((a, b) => a.data.order - b.data.order || a.slug.localeCompare(b.slug))
  assertRefs(refsOf('questions', questions, 'projects', (d) => d.projects), labs.projects.map((p) => p.slug), 'project')
  assertRefs(refsOf('questions', questions, 'notes', (d) => d.notes), labs.notes.map((n) => n.slug), 'note')
  return questions
}

// The projects a question names, in the order it names them.
export function projectsOf(question: Question, labs: Labs): Labs['projects'] {
  return question.projects.flatMap((slug) => labs.projects.filter((p) => p.slug === slug))
}

// The notes a question names, newest first.
export function notesOf(question: Question, labs: Labs): Labs['notes'] {
  return labs.notes.filter((n) => question.notes.includes(n.slug))
}
