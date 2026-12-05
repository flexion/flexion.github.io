import { url } from '../../../build/config'
import { StageTag } from '../stage-tag'
import { formatDate } from '../item-card'
import type { FeedItem } from '../../../labs/feed'

// A reverse-chronological list of Labs projects and notes. Each row shows
// its date, what it is, and its area inline, then its title and summary.
export function Feed({
  items,
  basePath,
  headingLevel = 3,
}: {
  items: FeedItem[]
  basePath: string
  headingLevel?: 3 | 4
}) {
  return (
    <ol class="feed">
      {items.map((item) => {
        const title = <a href={url(item.href, basePath)}>{item.title}</a>
        return (
          <li class="feed__item" data-type={item.type}>
            <p class="feed__meta">
              {item.date ? (
                <time datetime={item.date}>
                  {item.type === 'project' ? 'Updated ' : ''}
                  {formatDate(item.date)}
                </time>
              ) : null}
              <span>{item.label}</span>
              {item.area ? <a href={url(`/areas/${item.area.slug}/`, basePath)}>{item.area.title}</a> : null}
            </p>
            {headingLevel === 3 ? <h3 class="feed__title">{title}</h3> : <h4 class="feed__title">{title}</h4>}
            <p class="feed__summary">{item.summary}</p>
            {item.stage ? <StageTag stage={item.stage} /> : null}
          </li>
        )
      })}
    </ol>
  )
}
