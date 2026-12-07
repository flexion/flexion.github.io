import { raw } from 'hono/html'
import { marked } from 'marked'
import { Layout } from '../../design/common/layout'
import { ProjectCard } from '../../design/components/item-card'
import { formatPeriod, type Labs } from '../../labs/model'
import { CODE_LABELS, type Trial } from '../../labs/trials'
import type { Question } from '../../labs/questions'
import type { CollectionItem } from '../../build/collections'
import type { SiteConfig } from '../../build/config'
import { url } from '../../build/config'

const LINK_HEADINGS = { demo: 'Demo', repo: 'Code', 'case-study': 'Case study', doc: 'Read' } as const

export function TrialPage({
  trial,
  questions,
  labs,
  config,
}: {
  trial: CollectionItem<Trial>
  questions: CollectionItem<Question>[]
  labs: Labs
  config: SiteConfig
}) {
  const t = trial.data
  const question = questions.find((q) => q.slug === t.question)!
  const projects = labs.projects.filter((p) => t.projects.includes(p.slug))
  return (
    <Layout title={t.title} config={config}>
      <article class="lab-item content-page">
        <header class="lab-item__header">
          <p class="lab-item__kind">
            <a href={url('/trials/', config.basePath)}>Trials</a>
          </p>
          <h1>{t.title}</h1>
          <p class="lab-item__summary">{t.summary}</p>
        </header>
        <dl class="trial-facts">
          <div>
            <dt>The question</dt>
            <dd>
              <a href={url(`/questions/${question.slug}/`, config.basePath)}>{question.data.question}</a>
            </dd>
          </div>
          <div>
            <dt>For</dt>
            <dd>{t.partner}</dd>
          </div>
          {t.period || t.length ? (
            <div>
              <dt>{t.period ? 'When' : 'How long'}</dt>
              <dd>{t.period ? formatPeriod(t.period) : t.length}</dd>
            </div>
          ) : null}
          <div>
            <dt>Code</dt>
            <dd>{CODE_LABELS[t.code]}</dd>
          </div>
          {t.links.map((l) => (
            <div>
              <dt>{LINK_HEADINGS[l.kind]}</dt>
              <dd>
                <a href={l.url}>{l.label}</a>
              </dd>
            </div>
          ))}
        </dl>
        {raw(marked.parse(trial.body, { async: false }) as string)}
        {projects.length > 0 ? (
          <section aria-labelledby="project-heading">
            <h2 id="project-heading">Part of</h2>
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
