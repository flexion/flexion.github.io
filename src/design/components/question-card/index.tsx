import { url } from '../../../build/config'
import { StageTag } from '../stage-tag'
import {
  QUESTION_STATUS_LABELS,
  QUESTION_STATUS_PROMISES,
  type Question,
  type QuestionStatus as Status,
} from '../../../labs/questions'
import type { Project } from '../../../labs/model'
import type { CollectionItem } from '../../../build/collections'

// A block for one open question: the question as a heading linking to its page,
// why it matters, its status, and what answers it so far. `headingLevel` keeps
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
      <p class="question-card__meta">
        <QuestionStatus status={q.status} />
      </p>
      <p class="question-card__answers">
        <span class="question-card__answers-label">What answers it so far:</span>{' '}
        {projects.length === 0 ? (
          <span>Nothing yet.</span>
        ) : (
          projects.map((p, i) => (
            <>
              {i > 0 ? <span aria-hidden="true"> · </span> : null}
              <span class="question-card__answer">
                <a href={url(`/projects/${p.slug}/`, basePath)}>{p.data.title}</a> <StageTag stage={p.data.stage} />
              </span>
            </>
          ))
        )}
      </p>
    </article>
  )
}

// The status label for a question. The explanation is shown as visible text
// wherever `withPromise` is set, never only as a tooltip.
export function QuestionStatus({ status, withPromise = false }: { status: Status; withPromise?: boolean }) {
  return (
    <span class="question-status" data-status={status}>
      <span class="question-status__label">{QUESTION_STATUS_LABELS[status]}</span>
      {withPromise ? <span class="question-status__promise">{QUESTION_STATUS_PROMISES[status]}</span> : null}
    </span>
  )
}
