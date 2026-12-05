import { url } from '../../../build/config'
import { ProjectCard } from '../item-card'
import type { Area } from '../../../labs/areas'
import type { Project } from '../../../labs/model'
import type { CollectionItem } from '../../../build/collections'

// One area on a list page: its title (linked to the area page), its summary,
// its projects as cards, and a link to the area. Headings sit at
// `headingLevel`, the cards one level below.
export function AreaSection({
  area,
  projects,
  basePath,
  headingLevel = 2,
}: {
  area: CollectionItem<Area>
  projects: CollectionItem<Project>[]
  basePath: string
  headingLevel?: 2 | 3
}) {
  const id = `area-${area.slug}`
  const href = url(`/areas/${area.slug}/`, basePath)
  const title = <a href={href}>{area.data.title}</a>
  return (
    <section class="area-section" aria-labelledby={id}>
      <header class="area-section__header">
        {headingLevel === 2 ? (
          <h2 id={id} class="area-section__title">{title}</h2>
        ) : (
          <h3 id={id} class="area-section__title">{title}</h3>
        )}
        <p class="area-section__summary">{area.data.summary}</p>
      </header>
      <div class="item-list">
        {projects.map((p) => (
          <ProjectCard project={p} basePath={basePath} headingLevel={headingLevel === 2 ? 3 : 4} />
        ))}
      </div>
      <p class="area-section__more">
        <a href={href}>More on {area.data.title} &rarr;</a>
      </p>
    </section>
  )
}

