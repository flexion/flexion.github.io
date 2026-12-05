import { QuestionCard } from './index'

export function QuestionCardExamples() {
  return (
    <section id="question-card">
      <h2>Question card</h2>
      <p>
        A block for one question, used on the home page and the questions index. Wrap several in{' '}
        <code>.question-list</code>.
      </p>
      <div class="question-list">
        <QuestionCard
          basePath="/"
          headingLevel={3}
          question={{
            slug: 'example',
            body: '',
            data: {
              question: 'What is an example question?',
              summary: 'Why it matters to us, in a sentence or two.',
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
