# Area (`/areas/<slug>/`)

## Purpose

Explains one area of Labs work and gathers everything in it: the projects, and the notes written about them.

## Inputs

- `area` — one item of the areas collection (`content/areas/<slug>.md`).
- `labs` — projects and notes; notes newest first.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** the header shows "Area", the title as the `<h1>`, and the summary.
- **When the area has a body, then** it renders as markdown below the header.
- **When the area lists projects, then** a "Projects" `<h2>` section shows them as `ProjectCard`s (`<h3>`) in the
  order the area lists them.
- **When any note names one of those projects, then** a "Notes" `<h2>` section shows those notes as `NoteCard`s
  (`<h3>`), newest first.

## Fallbacks

- No body: nothing renders between the header and the projects.
- No projects, or no notes naming them: that section is omitted.
- An unknown project slug fails the build (`loadAreas`), so the page never shows a missing project.

## Tests

`tests/views/labs-indexes.test.tsx`; loading and reference checks in `tests/build/areas.test.ts`; the built pages in
`tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
