import { STAGE_LABELS, STAGE_PROMISES, type Stage } from '../../../labs/model'

// The maturity label shown on every Labs item. The promise text is exposed as
// a visible description wherever `withPromise` is set, never only as a tooltip.
export function StageTag({ stage, withPromise = false }: { stage: Stage; withPromise?: boolean }) {
  return (
    <span class="stage-tag" data-stage={stage}>
      <span class="stage-tag__label">{STAGE_LABELS[stage]}</span>
      {withPromise ? <span class="stage-tag__promise">{STAGE_PROMISES[stage]}</span> : null}
    </span>
  )
}

export function DraftNotice() {
  return (
    <p class="draft-notice">
      <strong>Draft.</strong> The people named here have not reviewed this yet.
    </p>
  )
}

// Notes are written by the people named, so they read "By". Projects credit
// everyone who committed to the code, so they read "Contributors:".
export function Byline({ people, label = 'By' }: { people: string[]; label?: 'By' | 'Contributors:' }) {
  if (people.length === 0) return null
  return (
    <p class="byline">
      {label}{' '}
      {people.map((login, i) => (
        <>
          {i > 0 ? (i === people.length - 1 ? ' and ' : ', ') : null}
          <a href={`https://github.com/${login}`} rel="noopener external">@{login}</a>
        </>
      ))}
    </p>
  )
}
