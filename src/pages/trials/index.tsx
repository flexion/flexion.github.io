import { Layout } from '../../design/common/layout'
import { TrialCard } from '../../design/components/item-card'
import { trialsFor, type Trial } from '../../labs/trials'
import type { Question } from '../../labs/questions'
import type { CollectionItem } from '../../build/collections'
import type { SiteConfig } from '../../build/config'
import { url } from '../../build/config'

export function TrialsIndex({
  trials,
  questions,
  config,
}: {
  trials: CollectionItem<Trial>[]
  questions: CollectionItem<Question>[]
  config: SiteConfig
}) {
  const asked = questions.filter((q) => trialsFor(q.slug, trials).length > 0)
  return (
    <Layout title="Trials" config={config}>
      <div class="l-stack" data-space="lg">
        <header class="lab-item__header">
          <h1>Trials</h1>
          <p class="lab-item__summary">
            Short attempts at a question, usually a few weeks long, for an agency, a non-profit or ourselves. We tell
            each one the same way: what we built, what we learned, and what happened next. Some of the code is
            public; some belongs to the people we built it for.
          </p>
        </header>
        {asked.map((q) => (
          <section class="trial-group" aria-labelledby={`q-${q.slug}`}>
            <h2 id={`q-${q.slug}`}>
              <a href={url(`/questions/${q.slug}/`, config.basePath)}>{q.data.question}</a>
            </h2>
            <div class="item-list">
              {trialsFor(q.slug, trials).map((t) => (
                <TrialCard trial={t} basePath={config.basePath} headingLevel={3} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Layout>
  )
}
