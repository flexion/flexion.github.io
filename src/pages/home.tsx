import { Layout } from '../design/common/layout'
import { CatalogTable, type CatalogGroup } from '../design/components/catalog-table'
import { formatDate } from '../design/components/item-card'
import { url } from '../build/config'
import type { Area } from '../labs/areas'
import { projectsOf, projectsWithoutArea } from '../labs/areas'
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

// The v-catalog hero: plain voice, "we" for Flexion.
export const HOME_HERO = {
  title: 'Flexion Labs',
  intro: [
    "We build software for government agencies. This is the code we've opened up from that work, and the AI experiments we're running now.",
  ],
}

const NOTES_LENGTH = 5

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
  const groups: CatalogGroup[] = areas
    .map((a) => ({ title: a.data.title, href: `/areas/${a.slug}/`, projects: projectsOf(a, labs) }))
    .filter((g) => g.projects.length > 0)
  const other = projectsWithoutArea(areas, labs)
  if (other.length > 0) groups.push({ title: 'Other projects', projects: other })
  const notes = labs.notes.slice(0, NOTES_LENGTH)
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

      {groups.length > 0 ? (
        <section class="home-catalog" aria-labelledby="catalog-heading">
          <h2 id="catalog-heading">What's here</h2>
          <CatalogTable groups={groups} basePath={config.basePath} />
        </section>
      ) : null}

      {notes.length > 0 ? (
        <section class="home-notes" aria-labelledby="notes-heading">
          <h2 id="notes-heading">Notes</h2>
          <ul class="home-notes__list">
            {notes.map((n) => (
              <li>
                <time datetime={n.data.date}>{formatDate(n.data.date)}</time>{' '}
                <a href={url(`/notes/${n.slug}/`, config.basePath)}>{n.data.title}</a>
              </li>
            ))}
          </ul>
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

