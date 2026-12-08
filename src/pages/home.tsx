import { Layout } from '../design/common/layout'
import { QuestionPanel, OpenQuestions } from '../design/components/question-panel'
import { url } from '../build/config'
import type { Question } from '../labs/questions'
import { trialsFor, type Trial } from '../labs/trials'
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

// The hero for the trials variant, kept here rather than in content/home.md
// so the shared content stays the same across preview variants.
export const HOME_HERO = {
  title: 'Flexion Labs',
  paragraphs: [
    'We build software for government agencies and non-profits. Some questions keep coming up in that work, so we try to answer them with short trials, usually a few weeks long.',
    "Here is what we tried, what we learned and what happened next. Some of the code is public. Some belongs to the people we built it for, and we say so.",
  ],
}

export function Home({
  learnMore,
  questions,
  trials,
  labs,
  config,
}: {
  learnMore: HeroContent['learnMore']
  questions: CollectionItem<Question>[]
  trials: CollectionItem<Trial>[]
  labs: Labs
  config: SiteConfig
}) {
  const asked = questions.filter((q) => trialsFor(q.slug, trials).length > 0)
  const open = questions.filter((q) => trialsFor(q.slug, trials).length === 0)
  return (
    <Layout title={null} config={config}>
      <section class="home-hero">
        <h1>{HOME_HERO.title}</h1>
        <div class="home-intro home-intro--lead">
          {HOME_HERO.paragraphs.map((p) => (
            <p>{p}</p>
          ))}
        </div>
      </section>

      <section class="home-trials" aria-labelledby="questions-heading">
        <h2 id="questions-heading">Questions, and what we tried</h2>
        <div class="home-trials__panels">
          {asked.map((q, i) => (
            <QuestionPanel question={q} trials={trialsFor(q.slug, trials)} number={i + 1} basePath={config.basePath} />
          ))}
        </div>
        <OpenQuestions questions={open} basePath={config.basePath} />
      </section>

      <section class="home-also" aria-labelledby="also-heading">
        <h2 id="also-heading">Also here</h2>
        <p>
          <a href={url('/projects/', config.basePath)}>Projects</a>: longer-running code that trials draw on
          ({labs.projects.length}). <a href={url('/notes/', config.basePath)}>Notes</a>: dated write-ups (
          {labs.notes.length}).
        </p>
      </section>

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
