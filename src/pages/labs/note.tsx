import { raw } from 'hono/html'
import { marked } from 'marked'
import { Layout } from '../../design/common/layout'
import { DraftNotice, Byline } from '../../design/components/stage-tag'
import { ProjectCard, formatDate } from '../../design/components/item-card'
import { NOTE_STATUS_LABELS, type Labs, type Note } from '../../labs/model'
import type { CollectionItem } from '../../build/collections'
import type { SiteConfig } from '../../build/config'

export function NotePage({
  note,
  labs,
  config,
}: {
  note: CollectionItem<Note>
  labs: Labs
  config: SiteConfig
}) {
  const n = note.data
  const projects = labs.projects.filter((p) => n.projects.includes(p.slug))
  return (
    <Layout title={n.title} config={config}>
      <article class="lab-item content-page">
        <header class="lab-item__header">
          <p class="lab-item__kind">
            Note · <time datetime={n.date}>{formatDate(n.date)}</time> · {NOTE_STATUS_LABELS[n.status]}
          </p>
          <h1>{n.title}</h1>
          <p class="lab-item__summary">{n.summary}</p>
          <Byline people={n.people} />
          {n.draft ? <DraftNotice /> : null}
        </header>
        {n.question ? (
          <>
            <h2>The question</h2>
            <p>{n.question}</p>
          </>
        ) : null}
        {note.body ? raw(marked.parse(note.body, { async: false }) as string) : null}
        {projects.length > 0 ? (
          <section aria-labelledby="related-heading">
            <h2 id="related-heading">Related work</h2>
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
