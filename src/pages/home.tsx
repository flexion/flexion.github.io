import { Layout } from '../design/common/layout'
import { Feed } from '../design/components/feed'
import { url } from '../build/config'
import type { Question } from '../labs/questions'
import { buildFeed } from '../labs/feed'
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
    "We build software for government agencies. This is the code we've opened up from that work, the AI experiments we're running now, and the questions behind them.",
  ],
}

const FEED_LENGTH = 10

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
  const feed = buildFeed(labs, questions).slice(0, FEED_LENGTH)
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

      {questions.length > 0 ? (
        <section class="home-questions" aria-labelledby="questions-heading">
          <h2 id="questions-heading">Questions we're asking</h2>
          <ul class="home-questions__list">
            {questions.map((q) => (
              <li>
                <a href={url(`/questions/${q.slug}/`, config.basePath)}>{q.data.question}</a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {feed.length > 0 ? (
        <section class="home-feed" aria-labelledby="feed-heading">
          <h2 id="feed-heading">Latest</h2>
          <Feed items={feed} basePath={config.basePath} />
          <p>
            <a href={url('/projects/', config.basePath)}>All projects &rarr;</a>
            {' · '}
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
