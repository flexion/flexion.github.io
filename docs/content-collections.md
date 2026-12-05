# Content collections

A content collection is a folder of markdown files, `content/<name>/<slug>.md`, each with YAML front-matter and an
optional markdown body. `src/build/collections.ts` loads and validates them so that a new kind of page (a project, a
note, an area) needs only a small schema and a page template, not another bespoke loader.

## Loading

```ts
import { loadCollection, type Fields } from './collections'

type Project = { title: string; stage: 'experiment' | 'supported'; people: string[] }

const parseProject = (f: Fields): Project => ({
  title: f.string('title'),
  stage: f.oneOf('stage', ['experiment', 'supported'] as const),
  people: f.stringList('people'),
})

const projects = await loadCollection(rootDir, 'projects', parseProject)
// [{ slug: 'iml', data: { title, stage, people }, body: '…markdown…' }, …]
```

- **Slugs** are the file name without `.md`: lowercase letters, digits and hyphens. They become URLs, so treat them as
  permanent.
- **A missing folder** is an empty collection, so a page type can ship before any content exists.
- **Items are sorted by slug.** Sort again by a field such as `order` or a date where the page needs it.
- **The body** is returned as markdown; the page renders it (for example with `marked`, as `ContentPage` does).

## Validation

`Fields` reads one item's front-matter. Each reader throws an error naming the file and the field, which fails the
build:

| Reader | Accepts |
|---|---|
| `string(f)` / `optionalString(f)` | a non-empty string / a string or nothing |
| `number(f, fallback?)` | a number |
| `boolean(f, fallback)` | `true` or `false` |
| `oneOf(f, values, fallback?)` | one of a fixed set of strings |
| `date(f)` / `optionalDate(f)` | a date written `YYYY-MM-DD` |
| `stringList(f)` | a list of strings (missing means empty) |
| `list(f, parse)` | a list of mappings, each parsed with its own `Fields` |

## References between items

When one item names another (a note naming its project, a project naming its area), check the names at build time:

```ts
import { assertRefs, refsOf } from './collections'

assertRefs(refsOf('notes', notes, 'project', (d) => d.project), projects.map((p) => p.slug), 'project')
```

`assertRefs` lists every broken reference in one error, so a single build run shows them all.

## Tests

`tests/build/collections.test.ts`, with fixtures in `tests/fixtures/collections/`.
