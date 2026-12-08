import { QuestionPanel, OpenQuestions } from './index'
import type { Trial } from '../../../labs/trials'

const trial = (slug: string, title: string, data: Partial<Trial>) => ({
  slug,
  body: '',
  data: {
    title,
    summary: '',
    question: 'example',
    partner: 'An example partner',
    sector: 'agency',
    code: 'public',
    projects: [],
    links: [],
    order: 1,
    ...data,
  } as Trial,
})

export function QuestionPanelExamples() {
  const question = {
    slug: 'example',
    body: '',
    data: {
      question: 'Can we answer this question with a short trial?',
      summary: 'Why it matters.',
      answer: 'One or two plain sentences on what we can say so far.',
      order: 1,
      projects: [],
      notes: [],
    },
  }
  return (
    <section id="question-panel">
      <h2>Question panel</h2>
      <p>
        One question on the home page, with what we can say so far and a tile for each trial. The tag shows who the
        trial was for.
      </p>
      <QuestionPanel
        question={question}
        number={1}
        basePath="/"
        trials={[
          trial('a', 'A trial for an agency', { length: 'Three months' }),
          trial('b', 'A trial for a non-profit', { sector: 'non-profit', code: 'not-public', length: 'Three weeks' }),
          trial('c', 'A trial of our own', { sector: 'flexion', period: { from: '2026-04', to: '2026-04' } }),
        ]}
      />
      <OpenQuestions basePath="/" questions={[{ ...question, slug: 'open', data: { ...question.data, question: 'A question with no trials yet?' } }]} />
    </section>
  )
}
