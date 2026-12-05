import { url } from '../../../build/config'
import { StageTag } from '../stage-tag'
import { formatDate } from '../item-card'
import type { FeedItem } from '../../../labs/feed'

// A reverse-chronological list of Labs projects and notes. Each row shows its
// date and what it is, then its title, summary, stage, and the question it
// belongs to.
export function Feed({ items, basePath }: { items: FeedItem[]; basePath: string }) {
  return (
    <ol class="feed">
      {items.map((item) => (
        <li class="feed__item" data-type={item.type}>
          <p class="feed__meta">
            {item.date ? (
              <time datetime={item.date}>
                {item.type === 'project' ? 'Updated ' : ''}
                {formatDate(item.date)}
              </time>
            ) : null}
            <span>{item.label}</span>
          </p>
          <h3 class="feed__title">
            <a href={url(item.href, basePath)}>{item.title}</a>
          </h3>
          <p class="feed__summary">{item.summary}</p>
          {item.stage ? <StageTag stage={item.stage} /> : null}
          {item.question ? (
            <p class="feed__question">
              Question: <a href={url(`/questions/${item.question.slug}/`, basePath)}>{item.question.text}</a>
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  )
}
