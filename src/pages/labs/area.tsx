import { raw } from 'hono/html'
import { marked } from 'marked'
import { Layout } from '../../design/common/layout'
import { ProjectCard, NoteCard } from '../../design/components/item-card'
import { projectsOf, notesOf, type Area } from '../../labs/areas'
import type { Labs } from '../../labs/model'
import type { CollectionItem } from '../../build/collections'
import type { SiteConfig } from '../../build/config'

export function AreaPage({
  area,
  labs,
  config,
}: {
  area: CollectionItem<Area>
  labs: Labs
  config: SiteConfig
}) {
  const a = area.data
  const projects = projectsOf(area, labs)
  const notes = notesOf(area, labs)
  return (
    <Layout title={a.title} config={config}>
      <article class="lab-item content-page">
        <header class="lab-item__header">
          <p class="lab-item__kind">Area</p>
          <h1>{a.title}</h1>
          <p class="lab-item__summary">{a.summary}</p>
        </header>
        {area.body ? raw(marked.parse(area.body, { async: false }) as string) : null}
        {projects.length > 0 ? (
          <section aria-labelledby="projects-heading">
            <h2 id="projects-heading">Projects</h2>
            <div class="item-list">
              {projects.map((p) => (
                <ProjectCard project={p} basePath={config.basePath} headingLevel={3} />
              ))}
            </div>
          </section>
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
