import { QuestionCard, QuestionStatus } from './index'
import { QUESTION_STATUSES } from '../../../labs/questions'

export function QuestionCardExamples() {
  return (
    <section id="question-card">
      <h2>Question card and status</h2>
      <p>
        A block for one open question, used on the home page and the questions index. Wrap several in{' '}
        <code>.question-list</code>.
      </p>
      <h3>Statuses</h3>
      <div class="l-cluster">
        {QUESTION_STATUSES.map((s) => (
          <QuestionStatus status={s} />
        ))}
      </div>
      <h3>With explanation</h3>
      <QuestionStatus status="open" withPromise />
      <h3>Card</h3>
      <div class="question-list">
        <QuestionCard
          basePath="/"
          headingLevel={3}
          question={{
            slug: 'example',
            body: '',
            data: {
              question: 'Can we answer an example question?',
              summary: 'Why it matters to us, in a sentence or two.',
              status: 'open',
              order: 1,
              projects: ['example'],
              notes: [],
            },
          }}
          projects={[
            {
              slug: 'example',
              body: '',
              data: {
                title: 'Example project',
                summary: 'One sentence.',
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
      </div>
    </section>
  )
}
