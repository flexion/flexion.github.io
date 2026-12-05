import { AreaSection } from './index'

export function AreaSectionExamples() {
  return (
    <section id="area-section">
      <h2>Area section</h2>
      <p>
        One area on a list page: its title linked to the area page, its summary, its projects as cards and a link to
        the area. Set <code>headingLevel</code> so the outline stays in order; the cards sit one level below.
      </p>
      <AreaSection
        basePath="/"
        headingLevel={3}
        area={{
          slug: 'example-area',
          body: '',
          data: {
            title: 'Example area',
            summary: 'One sentence on the kind of work this area holds.',
            order: 1,
            projects: ['example'],
          },
        }}
        projects={[
          {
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
          },
        ]}
      />
    </section>
  )
}
