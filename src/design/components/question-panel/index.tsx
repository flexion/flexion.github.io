import { url } from '../../../build/config'
import { formatPeriod } from '../../../labs/model'
import { CODE_LABELS, SECTOR_LABELS, type Trial } from '../../../labs/trials'
import type { Question } from '../../../labs/questions'
import type { CollectionItem } from '../../../build/collections'

// v-trials: one question on the home page, with what we can say so far and a
// tile for each trial that tried to answer it. The tag on each tile shows who
// the trial was for, so work for agencies, non-profits and Flexion sits side by
// side.

export function QuestionPanel({
  question,
  trials,
  number,
  basePath,
}: {
  question: CollectionItem<Question>
  trials: CollectionItem<Trial>[] // this question's trials, in display order
  number: number
  basePath: string
}) {
  const q = question.data
  const href = url(`/questions/${question.slug}/`, basePath)
  const headingId = `question-${question.slug}`
  return (
    <article class="question-panel" aria-labelledby={headingId}>
      <header class="question-panel__header">
        <p class="question-panel__number" aria-hidden="true">
          {String(number).padStart(2, '0')}
        </p>
        <h3 class="question-panel__title" id={headingId}>
          <a href={href}>{q.question}</a>
        </h3>
      </header>
      {q.answer ? (
        <p class="question-panel__answer">
          <strong>So far:</strong> {q.answer}
        </p>
      ) : (
        <p class="question-panel__answer">{q.summary}</p>
      )}
      <ul class="question-panel__trials" aria-label={`Trials for: ${q.question}`}>
        {trials.map((t) => (
          <li>
            <TrialTile trial={t} basePath={basePath} />
          </li>
        ))}
      </ul>
      <p class="question-panel__more">
        <a href={href}>
          More on this question<span class="visually-hidden">: {q.question}</span> &rarr;
        </a>
      </p>
    </article>
  )
}

export function TrialTile({ trial, basePath }: { trial: CollectionItem<Trial>; basePath: string }) {
  const t = trial.data
  const when = t.period ? formatPeriod(t.period) : t.length
  return (
    <article class="trial-tile" data-sector={t.sector}>
      <p class="trial-tile__sector">{SECTOR_LABELS[t.sector]}</p>
      <h4 class="trial-tile__title">
        <a href={url(`/trials/${trial.slug}/`, basePath)}>{t.title}</a>
      </h4>
      <p class="trial-tile__for">For {t.partner}</p>
      <p class="trial-tile__meta">
        {when ? <span>{when}</span> : null}
        <span class="trial-tile__code" data-code={t.code}>
          Code: {CODE_LABELS[t.code].toLowerCase()}
        </span>
      </p>
    </article>
  )
}

// Questions with no trials yet, as a short list after the panels.
export function OpenQuestions({
  questions,
  basePath,
}: {
  questions: CollectionItem<Question>[]
  basePath: string
}) {
  if (questions.length === 0) return null
  return (
    <section class="open-questions" aria-labelledby="open-questions-heading">
      <h3 id="open-questions-heading">Also asking, no trials yet</h3>
      <ul>
        {questions.map((q) => (
          <li>
            <a href={url(`/questions/${q.slug}/`, basePath)}>{q.data.question}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
