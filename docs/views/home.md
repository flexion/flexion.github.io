# Home (`/`)

## Purpose

First impression for every visitor. A short opening, links to the areas of work, then one list of the latest
projects and notes, newest first, then the hand-off to the commitment page and to flexion.us.

## Inputs

- `learnMore` — `{ commitment, about }` from `content/home.md` front-matter (`src/build/hero.ts`).
- `areas` — the areas collection (`content/areas/`), sorted by `order`.
- `labs` — projects and notes (`src/labs/model.ts`).
- `config` — base path, build time.

The hero text is `HOME_HERO` in `src/pages/home.tsx`, not `content/home.md`: this preview variant's opening is its
own.

## Behavior

- **When the page loads, then** the hero renders "Flexion Labs" as the page's only `<h1>`, the opening, and an inline
  "Areas:" line linking to each area page in `order`.
- **Then** "Latest" renders up to ten items from `buildFeed` (`src/labs/feed.ts`) with the `Feed` component. Dates
  are coarse: a note shows the month it was written; a project shows its `period`, when the bulk of the work was
  done ("November 2026", "2024–2026"). Sorted newest first by month (a project by the end of its period; at the
  same month, projects before notes); projects with no period come last, in their usual order. Each row shows its date, its kind
  ("Note", "Tool", "Specification"…), and its area inline, then its title (`<h3>`), summary and, for projects, its
  stage. Links to `/projects/` and `/notes/` follow.
- **When the page loads, then** a "Learn more" section renders two teasers: one linking to `/commitment/`, one to
  `https://flexion.us/`.
- Every internal link is built with `url(path, config.basePath)`, so previews link within the preview.

## Fallbacks

- No areas: the "Areas:" line is omitted.
- No projects or notes: the "Latest" section is omitted.
- A note's area is the area of the first project it names; a note naming no project shows no area.

## Tests

`tests/views/home.test.tsx`, with fixtures in `tests/fixtures/workbench.ts`; the built page in
`tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
