# Projects index (`/projects/`)

## Purpose

Lists everything our work has produced, grouped by stage, so a reader knows what they can rely on.

## Inputs

- `labs` — projects, already sorted by `order` by `loadLabs`.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** "Projects" is the `<h1>`, followed by a short introduction.
- **Then** one section per stage that has projects renders in `STAGES` order (playground to retired): the stage label
  as an `<h2>`, its promise (`STAGE_PROMISES`), and its projects as `ProjectCard`s with `<h3>` titles.

## Fallbacks

- Stages with no projects are omitted.

## Tests

`tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
