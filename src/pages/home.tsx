import { Layout } from '../design/common/layout'
import { AreaSection } from '../design/components/area-section'
import { NoteCard } from '../design/components/item-card'
import { url } from '../build/config'
import { projectsOf, type Area } from '../labs/areas'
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
    'Flexion Labs is where we share code and notes from our work. Some of the code is open source from projects we did for the General Services Administration (GSA). The rest comes from recent experiments with AI, which we write up as notes. Each project page shows its stage.',
  ],
}

const LATEST_NOTES = 3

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
  const latest = labs.notes.slice(0, LATEST_NOTES)
  return (
    <Layout title={null} config={config}>
      <section class="home-hero">
        <h1>{HOME_HERO.title}</h1>
        <div class="home-intro home-intro--lead">
          {HOME_HERO.intro.map((p) => (
            <p>{p}</p>
          ))}
        </div>
      </section>

      {areas.map((area) => (
        <AreaSection area={area} projects={projectsOf(area, labs)} basePath={config.basePath} headingLevel={2} />
      ))}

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
