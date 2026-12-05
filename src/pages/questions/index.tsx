import { Layout } from '../../design/common/layout'
import { QuestionCard } from '../../design/components/question-card'
import { projectsOf, type Question } from '../../labs/questions'
import type { Labs } from '../../labs/model'
import type { CollectionItem } from '../../build/collections'
import type { SiteConfig } from '../../build/config'

export function QuestionsIndex({
  questions,
  labs,
  config,
}: {
  questions: CollectionItem<Question>[]
  labs: Labs
  config: SiteConfig
}) {
  return (
    <Layout title="Questions" config={config}>
      <div class="l-stack" data-space="lg">
        <header class="lab-item__header">
          <h1>Questions</h1>
          <p class="lab-item__summary">
            Questions that come up in our work for government agencies. Each one links to our notes and to the
            projects that relate to it.
          </p>
        </header>
        <div class="question-list">
          {questions.map((q) => (
            <QuestionCard question={q} projects={projectsOf(q.data, labs)} basePath={config.basePath} headingLevel={2} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
