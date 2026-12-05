# Home (`/`)

## Purpose

First impression for every visitor. Says what Flexion Labs is, lists the questions our work is grouped by with the
projects each one names, and shows the latest notes. Then hands visitors off to the commitment page and
to flexion.us.

## Inputs

- `learnMore` — `{ commitment, about }` read from `content/home.md` front-matter by `src/build/hero.ts`. The rest of
  `content/home.md` (title, subtitle, intro) is not used by this variant.
- `questions` — the questions collection (`content/questions/*.md`), sorted by `order`.
- `labs` — projects and notes (`content/projects/`, `content/notes/`), notes newest first.
- `config` — base path, build time.

The hero text is `HOME_HERO` in `src/pages/home.tsx`, kept in code so that the shared content files stay the same
across preview variants.

## Behavior

- **When the page loads, then** the hero renders "Flexion Labs" as the only `<h1>` and a one-paragraph intro
  (`HOME_HERO` in `src/pages/home.tsx`).
- **Then** "Questions we're asking" lists every question, in `order`, as a link to `/questions/<slug>/`.
- **Then** "Latest" renders up to ten items from `buildFeed` (`src/labs/feed.ts`) with the `Feed` component, newest
  first. Dates are coarse: a note shows the month it was written; a project shows its `period`, when the bulk of the work
  was done. Sorted newest first by month (a project by the end of its period; projects before notes at the same
  month); projects with no period come last. Each row
  shows its date and kind, then its title (`<h3>`), summary, stage (projects), and "Question: …" linking to the
  first question that lists it (for a note: lists the note, or else lists one of its projects). Links to
  `/projects/` and `/notes/` follow.
- **Then** "Learn more" renders the commitment and about-Flexion teasers.
- Every internal link is built with `url(path, config.basePath)`.

## Fallbacks

- A question that names no projects shows "None yet." on its projects line.
- With no notes, the "Latest notes" section is omitted.
- With no questions, the section renders its heading and the link to the questions index.

## Tests

`tests/views/home.test.tsx` encodes each behavior above. `tests/build/smoke.test.ts` checks the built home page links
to every question, and `tests/a11y/pages.test.ts` scans it.
