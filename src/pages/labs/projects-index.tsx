import { Layout } from '../../design/common/layout'
import { ProjectCard } from '../../design/components/item-card'
import { STAGES, STAGE_LABELS, STAGE_PROMISES, type Labs } from '../../labs/model'
import type { SiteConfig } from '../../build/config'

export function ProjectsIndex({ labs, config }: { labs: Labs; config: SiteConfig }) {
  const groups = STAGES.map((stage) => ({
    stage,
    projects: labs.projects.filter((p) => p.data.stage === stage),
  })).filter((g) => g.projects.length > 0)
  return (
    <Layout title="Projects" config={config}>
      <div class="l-stack" data-space="lg">
        <header class="lab-item__header">
          <h1>Projects</h1>
          <p class="lab-item__summary">
            What our work has produced: products, tools, specifications and patterns. Grouped by how far along each
            one is, so you know what you can rely on.
          </p>
        </header>
        {groups.map((g) => (
          <section aria-labelledby={`stage-${g.stage}`} class="l-stack">
            <h2 id={`stage-${g.stage}`}>{STAGE_LABELS[g.stage]}</h2>
            <p>{STAGE_PROMISES[g.stage]}</p>
            <div class="item-list">
              {g.projects.map((p) => (
                <ProjectCard project={p} basePath={config.basePath} headingLevel={3} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Layout>
  )
}
