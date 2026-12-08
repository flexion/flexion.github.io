import { raw } from 'hono/html'
import { marked } from 'marked'
import { Layout } from '../../design/common/layout'
import { ProjectCard, NoteCard, TrialCard } from '../../design/components/item-card'
import { trialsFor, type Trial } from '../../labs/trials'
import { projectsOf, notesOf, type Question } from '../../labs/questions'
import type { Labs } from '../../labs/model'
import type { CollectionItem } from '../../build/collections'
import type { SiteConfig } from '../../build/config'
import { url } from '../../build/config'

export function QuestionPage({
  question,
  trials,
  labs,
  config,
}: {
  question: CollectionItem<Question>
  trials: CollectionItem<Trial>[]
  labs: Labs
  config: SiteConfig
}) {
  const q = question.data
  const projects = projectsOf(q, labs)
  const notes = notesOf(q, labs)
  const tried = trialsFor(question.slug, trials)
  return (
    <Layout title={q.question} config={config}>
      <article class="lab-item content-page">
        <header class="lab-item__header">
          <p class="lab-item__kind">
            <a href={url('/questions/', config.basePath)}>Questions</a>
          </p>
          <h1>{q.question}</h1>
          <p class="lab-item__summary">{q.summary}</p>
          {q.answer ? (
            <p class="question-panel__answer">
              <strong>So far:</strong> {q.answer}
            </p>
          ) : null}
        </header>
        {question.body ? (
          <section aria-labelledby="so-far-heading">
            <h2 id="so-far-heading">So far</h2>
            {raw(marked.parse(question.body, { async: false }) as string)}
          </section>
        ) : null}
        <section aria-labelledby="trials-heading">
          <h2 id="trials-heading">Trials</h2>
          {tried.length > 0 ? (
            <div class="item-list">
              {tried.map((t) => (
                <TrialCard trial={t} basePath={config.basePath} headingLevel={3} />
              ))}
            </div>
          ) : (
            <p>No trials yet.</p>
          )}
        </section>
        {notes.length > 0 ? (
          <section aria-labelledby="notes-heading">
            <h2 id="notes-heading">Notes</h2>
            <div class="item-list">
              {notes.map((n) => (
                <NoteCard note={n} basePath={config.basePath} headingLevel={3} />
              ))}
            </div>
          </section>
        ) : null}
        {projects.length > 0 ? (
          <section aria-labelledby="came-out-heading">
            <h2 id="came-out-heading">Projects</h2>
            <div class="item-list">
              {projects.map((p) => (
                <ProjectCard project={p} basePath={config.basePath} headingLevel={3} />
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </Layout>
  )
}
