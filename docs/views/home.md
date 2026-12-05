# Home (`/`)

## Purpose

First impression for every visitor. Tells the story of how Flexion works: an opening in plain voice, then each area of
work with its projects, then the latest notes, then the hand-off to the commitment page and to flexion.us.

## Inputs

- `learnMore` — `{ commitment, about }` from `content/home.md` front-matter (`src/build/hero.ts`).
- `areas` — the areas collection (`content/areas/`), sorted by `order`.
- `labs` — projects and notes (`src/labs/model.ts`); notes newest first.
- `config` — base path, build time.

The hero text is `HOME_HERO` in `src/pages/home.tsx`, not `content/home.md`: this preview variant's opening is its
own.

## Behavior

- **When the page loads, then** the hero renders "Flexion Labs" as the page's only `<h1>`, followed by the opening
  paragraphs.
- **For each area, in `order`, then** an `AreaSection` renders: the area title as an `<h2>` linked to
  `/areas/<slug>/`, its summary, its projects as `ProjectCard`s (`<h3>`) in the area's own order, and a "More on
  <area>" link.
- **When there are notes, then** "Latest notes" renders up to three `NoteCard`s, newest first, and an "All notes"
  link to `/notes/`.
- **When the page loads, then** a "Learn more" section renders two teasers: one linking to `/commitment/`, one to
  `https://flexion.us/`. The grid collapses to a single column below 48rem.
- Every internal link is built with `url(path, config.basePath)`, so previews link within the preview.

## Fallbacks

- No areas: the page goes straight from the hero to the notes.
- No notes: the "Latest notes" section is omitted.
- A project in no area does not appear on the home page; it is listed on `/projects/`.

## Tests

`tests/views/home.test.tsx`, with fixtures in `tests/fixtures/workbench.ts`; the built page in
`tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
