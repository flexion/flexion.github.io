import { Feed } from './index'

export function FeedExamples() {
  return (
    <section id="feed">
      <h2>Feed</h2>
      <p>A reverse-chronological list of Labs projects and notes, used on the home page.</p>
      <Feed
        basePath="/"
        items={[
          {
            type: 'note',
            slug: 'example-note',
            href: '/notes/example-note/',
            title: 'Example note',
            summary: 'What was tried, in one sentence.',
            label: 'Note',
            date: '2026-11-20',
            question: { slug: 'example', text: 'An example question?' },
          },
          {
            type: 'project',
            slug: 'example',
            href: '/projects/example/',
            title: 'Example project',
            summary: 'What the code does, in one sentence.',
            label: 'Tool',
            date: '2026-10-01',
            stage: 'experiment',
          },
        ]}
      />
    </section>
  )
}
