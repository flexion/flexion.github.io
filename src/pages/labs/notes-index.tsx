import { Layout } from '../../design/common/layout'
import { NoteCard } from '../../design/components/item-card'
import type { Labs } from '../../labs/model'
import type { SiteConfig } from '../../build/config'

export function NotesIndex({ labs, config }: { labs: Labs; config: SiteConfig }) {
  return (
    <Layout title="Notes" config={config}>
      <div class="l-stack" data-space="lg">
        <header class="lab-item__header">
          <h1>Notes</h1>
          <p class="lab-item__summary">
            Dated write-ups of things we tried, newest first.
          </p>
        </header>
        {labs.notes.length > 0 ? (
          <div class="item-list">
            {labs.notes.map((n) => (
              <NoteCard note={n} basePath={config.basePath} headingLevel={2} />
            ))}
          </div>
        ) : (
          <p>No notes yet.</p>
        )}
      </div>
    </Layout>
  )
}
