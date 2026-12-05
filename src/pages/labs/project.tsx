import { raw } from 'hono/html'
import { marked } from 'marked'
import { Layout } from '../../design/common/layout'
import { StageTag, DraftNotice, Byline } from '../../design/components/stage-tag'
import { NoteCard } from '../../design/components/item-card'
import { KIND_LABELS, formatPeriod, type Labs, type Project } from '../../labs/model'
import type { CollectionItem } from '../../build/collections'
import type { SiteConfig } from '../../build/config'

const LINK_HEADINGS = { demo: 'Demo', repo: 'Repository', 'case-study': 'Case study', doc: 'Read' } as const

export function ProjectPage({
  project,
  labs,
  config,
}: {
  project: CollectionItem<Project>
  labs: Labs
  config: SiteConfig
}) {
  const p = project.data
  const notes = labs.notes.filter((n) => n.data.projects.includes(project.slug))
  return (
    <Layout title={p.title} config={config}>
      <article class="lab-item content-page">
        <header class="lab-item__header">
          <p class="lab-item__kind">
            {KIND_LABELS[p.kind]}
            {p.period ? ` · ${formatPeriod(p.period)}` : null}
          </p>
          <h1>{p.title}</h1>
          <p class="lab-item__summary">{p.summary}</p>
          {p.state ? <StageTag stage={p.stage} /> : <StageTag stage={p.stage} withPromise />}
          {p.state ? <p class="lab-item__state">{p.state}</p> : null}
          <Byline people={p.people} label="Contributors:" />
          {p.draft ? <DraftNotice /> : null}
        </header>
        {project.body ? raw(marked.parse(project.body, { async: false }) as string) : null}
        {p.origin ? (
          <>
            <h2>Where it came from</h2>
            <p>{p.origin}</p>
          </>
        ) : null}
        {p.license ? (
          <>
            <h2>License</h2>
            <p>{p.license}</p>
          </>
        ) : null}
        {p.links.length > 0 ? (
          <>
            <h2>Links</h2>
            <ul>
              {p.links.map((l) => (
                <li>
                  {LINK_HEADINGS[l.kind]}: <a href={l.url}>{l.label}</a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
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
      </article>
    </Layout>
  )
}
