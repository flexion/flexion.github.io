# Projects index (`/projects/`)

## Purpose

Lists every Labs project, grouped by area, so a reader can see the whole of Labs on one page. The primary navigation
links here as "Projects".

## Inputs

- `areas` — the areas collection, sorted by `order`.
- `labs` — projects (sorted by `order`) and notes.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** "Projects" renders as the `<h1>` with one sentence of introduction.
- **For each area, in `order`, then** an `AreaSection` renders with an `<h2>` linked to the area page, the summary,
  and the area's projects as `ProjectCard`s (`<h3>`).
- **When some projects are in no area, then** an "Other projects" `<h2>` section lists them in project `order`.

## Fallbacks

- No areas: only "Other projects" renders, listing every project.
- Every project in an area: "Other projects" is omitted.

## Tests

`tests/views/labs-indexes.test.tsx`; the built page in `tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
