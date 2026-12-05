import { Layout } from '../design/common/layout'
import { QuestionCard } from '../design/components/question-card'
import { NoteCard } from '../design/components/item-card'
import { url } from '../build/config'
import { projectsOf, type Question } from '../labs/questions'
import type { Labs } from '../labs/model'
import type { CollectionItem } from '../build/collections'
import type { SiteConfig } from '../build/config'

// Loaded from content/home.md by src/build/hero.ts. This variant uses only
// `learnMore`; its hero is HOME_HERO below.
export type HeroContent = {
  title: string
  subtitle: string
  intro: string // pre-rendered HTML
  learnMore: {
    commitment: string
    about: string
  }
}

// The hero for the questions variant, kept here rather than in content/home.md
// so the shared content stays the same across preview variants.
export const HOME_HERO = {
  title: 'Flexion Labs',
  paragraphs: [
    'Flexion Labs is where we work on questions in the open.',
    'We build software for public agencies, and we keep running into the same hard questions: how to make a form friendly, how to trust a machine to read a document, how to let AI help without letting it make things up.',
    "Here is what we're trying, what we've found so far, and the tools that came out of it. Some of it is solid. Some of it is a first attempt. Each page says which.",
  ],
}

const LATEST_NOTES = 3

export function Home({
  learnMore,
  questions,
  labs,
  config,
}: {
  learnMore: HeroContent['learnMore']
  questions: CollectionItem<Question>[]
  labs: Labs
  config: SiteConfig
}) {
  const latest = labs.notes.slice(0, LATEST_NOTES)
  return (
    <Layout title={null} config={config}>
      <section class="home-hero">
        <h1>{HOME_HERO.title}</h1>
        <div class="home-intro">
          {HOME_HERO.paragraphs.map((p) => (
            <p>{p}</p>
          ))}
        </div>
      </section>

      <section class="home-questions" aria-labelledby="questions-heading">
        <h2 id="questions-heading">Questions we're exploring</h2>
        <div class="question-list">
          {questions.map((q) => (
            <QuestionCard question={q} projects={projectsOf(q.data, labs)} basePath={config.basePath} headingLevel={3} />
          ))}
        </div>
        <p>
          <a href={url('/questions/', config.basePath)}>All questions &rarr;</a>
        </p>
      </section>

      {latest.length > 0 ? (
        <section class="home-notes" aria-labelledby="notes-heading">
          <h2 id="notes-heading">Latest notes</h2>
          <div class="item-list">
            {latest.map((n) => (
              <NoteCard note={n} basePath={config.basePath} headingLevel={3} />
            ))}
          </div>
          <p>
            <a href={url('/notes/', config.basePath)}>All notes &rarr;</a>
          </p>
        </section>
      ) : null}

      <section class="home-learn-more" aria-labelledby="learn-more-heading">
        <h2 id="learn-more-heading">Learn more</h2>
        <div class="home-learn-more__grid">
          <article class="home-learn-more__item">
            <h3>Our open source commitment</h3>
            <p>{learnMore.commitment}</p>
            <p>
              <a href={url('/commitment/', config.basePath)}>Read our commitment &rarr;</a>
            </p>
          </article>
          <article class="home-learn-more__item">
            <h3>About Flexion</h3>
            <p>{learnMore.about}</p>
            <p>
              <a href="https://flexion.us/" rel="noopener external">Learn about Flexion &rarr;</a>
            </p>
          </article>
        </div>
      </section>
    </Layout>
  )
}
