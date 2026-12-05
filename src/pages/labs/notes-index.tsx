import { Layout } from '../../design/common/layout'
import { NoteCard } from '../../design/components/item-card'
import type { Labs } from '../../labs/model'
import type { SiteConfig } from '../../build/config'

export function NotesIndex({ labs, config }: { labs: Labs; config: SiteConfig }) {
  return (
    <Layout title="Notes" config={config}>
      <header class="page-intro">
        <h1>Notes</h1>
        <p>
          Dated write-ups of what we tried and what we found, newest first. Each is written once and then left as a
          record.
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
    </Layout>
  )
}
