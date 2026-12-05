import { Layout } from '../../design/common/layout'
import { AreaSection } from '../../design/components/area-section'
import { ProjectCard } from '../../design/components/item-card'
import { projectsOf, projectsWithoutArea, type Area } from '../../labs/areas'
import type { Labs } from '../../labs/model'
import type { CollectionItem } from '../../build/collections'
import type { SiteConfig } from '../../build/config'

export function ProjectsIndex({
  areas,
  labs,
  config,
}: {
  areas: CollectionItem<Area>[]
  labs: Labs
  config: SiteConfig
}) {
  const other = projectsWithoutArea(areas, labs)
  return (
    <Layout title="Projects" config={config}>
      <header class="page-intro">
        <h1>Projects</h1>
        <p>Everything we have put in Labs, grouped by the area of work it comes from. Each says how far along it is.</p>
      </header>
      {areas.map((area) => (
        <AreaSection area={area} projects={projectsOf(area, labs)} basePath={config.basePath} headingLevel={2} />
      ))}
      {other.length > 0 ? (
        <section aria-labelledby="other-heading">
          <h2 id="other-heading">Other projects</h2>
          <div class="item-list">
            {other.map((p) => (
              <ProjectCard project={p} basePath={config.basePath} headingLevel={3} />
            ))}
          </div>
        </section>
      ) : null}
    </Layout>
  )
}
