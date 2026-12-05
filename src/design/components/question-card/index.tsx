import { url } from '../../../build/config'
import { StageTag } from '../stage-tag'
import type { Question } from '../../../labs/questions'
import type { Project } from '../../../labs/model'
import type { CollectionItem } from '../../../build/collections'

// A block for one question: the question as a heading linking to its page,
// why it matters, and the projects it names. `headingLevel` keeps
// the page outline in order wherever the card is placed.
type Level = 2 | 3

export function QuestionCard({
  question,
  projects,
  basePath,
  headingLevel = 2,
}: {
  question: CollectionItem<Question>
  projects: CollectionItem<Project>[] // the projects the question names, in display order
  basePath: string
  headingLevel?: Level
}) {
  const q = question.data
  const link = <a href={url(`/questions/${question.slug}/`, basePath)}>{q.question}</a>
  return (
    <article class="question-card">
      {headingLevel === 2 ? (
        <h2 class="question-card__title">{link}</h2>
      ) : (
        <h3 class="question-card__title">{link}</h3>
      )}
      <p class="question-card__summary">{q.summary}</p>
      <p class="question-card__projects">
        <span class="question-card__projects-label">Projects:</span>{' '}
        {projects.length === 0 ? (
          <span>None yet.</span>
        ) : (
          projects.map((p, i) => (
            <>
              {i > 0 ? <span aria-hidden="true"> · </span> : null}
              <span class="question-card__project">
                <a href={url(`/projects/${p.slug}/`, basePath)}>{p.data.title}</a> <StageTag stage={p.data.stage} />
              </span>
            </>
          ))
        )}
      </p>
    </article>
  )
}
