import { ProjectCard, NoteCard } from './index'

export function ItemCardExamples() {
  return (
    <section id="item-card">
      <h2>Item cards</h2>
      <p>Cards for listing Labs projects and notes. Wrap several in <code>.item-list</code>.</p>
      <div class="item-list">
        <ProjectCard
          basePath="/"
          headingLevel={3}
          project={{
            slug: 'example',
            body: '',
            data: {
              title: 'Example project',
              summary: 'One sentence on what it is and who it is for.',
              kind: 'tool',
              stage: 'experiment',
              people: [],
              links: [],
              order: 1,
              draft: false,
            },
          }}
        />
        <NoteCard
          basePath="/"
          headingLevel={3}
          note={{
            slug: 'example-note',
            body: '',
            data: {
              title: 'Example note',
              date: '2026-11-20',
              summary: 'What we tried and what we found, in one sentence.',
              status: 'concluded',
              people: [],
              projects: [],
              draft: false,
            },
          }}
        />
      </div>
    </section>
  )
}
