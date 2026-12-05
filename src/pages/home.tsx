import { Layout } from '../design/common/layout'
import { Feed } from '../design/components/feed'
import { url } from '../build/config'
import type { Area } from '../labs/areas'
import { buildFeed } from '../labs/feed'
import type { Labs } from '../labs/model'
import type { CollectionItem } from '../build/collections'
import type { SiteConfig } from '../build/config'

// Read from content/home.md by src/build/hero.ts. This variant uses only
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

// The v-workbench hero: plain voice, "we" for Flexion.
export const HOME_HERO = {
  title: 'Flexion Labs',
  intro: [
    "We build software for government agencies. This is the code we've opened up from that work, and the AI experiments we're running now.",
  ],
}

const FEED_LENGTH = 10

export function Home({
  learnMore,
  areas,
  labs,
  config,
}: {
  learnMore: HeroContent['learnMore']
  areas: CollectionItem<Area>[]
  labs: Labs
  config: SiteConfig
}) {
  const feed = buildFeed(labs, areas).slice(0, FEED_LENGTH)
  return (
    <Layout title={null} config={config}>
      <section class="home-hero">
        <h1>{HOME_HERO.title}</h1>
        <div class="home-intro home-intro--lead">
          {HOME_HERO.intro.map((p) => (
            <p>{p}</p>
          ))}
        </div>
        {areas.length > 0 ? (
          <p class="home-areas">
            Areas:{' '}
            {areas.map((a, i) => (
              <>
                {i > 0 ? ' · ' : null}
                <a href={url(`/areas/${a.slug}/`, config.basePath)}>{a.data.title}</a>
              </>
            ))}
          </p>
        ) : null}
      </section>

      {feed.length > 0 ? (
        <section class="home-feed" aria-labelledby="feed-heading">
          <h2 id="feed-heading">Latest</h2>
          <Feed items={feed} basePath={config.basePath} headingLevel={3} />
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
