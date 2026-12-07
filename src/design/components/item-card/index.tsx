import { url } from '../../../build/config'
import { StageTag } from '../stage-tag'
import { KIND_LABELS, NOTE_STATUS_LABELS, formatPeriod, type Project, type Note } from '../../../labs/model'
import { CODE_LABELS, type Trial } from '../../../labs/trials'
import type { CollectionItem } from '../../../build/collections'

// Cards for listing Labs projects and notes on index pages. `headingLevel`
// keeps the page outline in order wherever the card is placed.
type Level = 2 | 3 | 4

function Heading({ level, children }: { level: Level; children: any }) {
  if (level === 2) return <h2 class="item-card__title">{children}</h2>
  if (level === 3) return <h3 class="item-card__title">{children}</h3>
  return <h4 class="item-card__title">{children}</h4>
}

export function ProjectCard({
  project,
  basePath,
  headingLevel = 3,
}: {
  project: CollectionItem<Project>
  basePath: string
  headingLevel?: Level
}) {
  const p = project.data
  return (
    <article class="item-card">
      <Heading level={headingLevel}>
        <a href={url(`/projects/${project.slug}/`, basePath)}>{p.title}</a>
      </Heading>
      <p class="item-card__meta">
        <StageTag stage={p.stage} /> <span>{KIND_LABELS[p.kind]}</span>
      </p>
      <p>{p.summary}</p>
    </article>
  )
}

export function NoteCard({
  note,
  basePath,
  headingLevel = 3,
}: {
  note: CollectionItem<Note>
  basePath: string
  headingLevel?: Level
}) {
  const n = note.data
  return (
    <article class="item-card item-card--note">
      <p class="item-card__meta">
        <time datetime={n.date}>{formatDate(n.date)}</time> · <span>{NOTE_STATUS_LABELS[n.status]}</span>
      </p>
      <Heading level={headingLevel}>
        <a href={url(`/notes/${note.slug}/`, basePath)}>{n.title}</a>
      </Heading>
      <p>{n.summary}</p>
    </article>
  )
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

// v-trials: who a trial was for, when or how long, and whether its code is public.
export function trialMeta(t: Trial): string {
  const when = t.period ? formatPeriod(t.period) : t.length
  return [t.partner, when, `Code: ${CODE_LABELS[t.code].toLowerCase()}`].filter(Boolean).join(' · ')
}

export function TrialCard({
  trial,
  basePath,
  headingLevel = 3,
}: {
  trial: CollectionItem<Trial>
  basePath: string
  headingLevel?: Level
}) {
  const t = trial.data
  return (
    <article class="item-card item-card--trial">
      <Heading level={headingLevel}>
        <a href={url(`/trials/${trial.slug}/`, basePath)}>{t.title}</a>
      </Heading>
      <p class="item-card__meta">{trialMeta(t)}</p>
      <p>{t.summary}</p>
    </article>
  )
}
