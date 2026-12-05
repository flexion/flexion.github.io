import { url } from '../../../build/config'
import { formatPeriod, STAGE_PROMISES, type Project } from '../../../labs/model'
import type { CollectionItem } from '../../../build/collections'

export type CatalogGroup = { title: string; href?: string; projects: CollectionItem<Project>[] }

// Everything in Labs as one plain table, grouped by area. Each row says what
// the thing is, where it stands, when the work was done, its license, and
// where to find it. On narrow screens each row stacks into a block.
export function CatalogTable({ groups, basePath }: { groups: CatalogGroup[]; basePath: string }) {
  return (
    <table class="catalog-table">
      <thead>
        <tr>
          <th scope="col">Project</th>
          <th scope="col">Where it stands</th>
          <th scope="col">Work done</th>
          <th scope="col">License</th>
          <th scope="col">Links</th>
        </tr>
      </thead>
      {groups.map((g) => (
        <tbody>
          <tr class="catalog-table__group">
            <th scope="colgroup" colspan={5}>
              {g.href ? <a href={url(g.href, basePath)}>{g.title}</a> : g.title}
            </th>
          </tr>
          {g.projects.map((p) => (
            <tr>
              <th scope="row" data-label="Project">
                <a href={url(`/projects/${p.slug}/`, basePath)}>{p.data.title}</a>
                <span class="catalog-table__summary">{p.data.summary}</span>
              </th>
              <td data-label="Where it stands">{p.data.state ?? STAGE_PROMISES[p.data.stage]}</td>
              <td data-label="Work done">{p.data.period ? formatPeriod(p.data.period) : '—'}</td>
              <td data-label="License">{p.data.license ?? '—'}</td>
              <td data-label="Links">
                {p.data.links.length > 0 ? (
                  <ul class="catalog-table__links">
                    {p.data.links.map((l) => (
                      <li>
                        <a href={l.url} rel="noopener external">{l.label}</a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  '—'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  )
}
