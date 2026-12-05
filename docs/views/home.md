# Home (`/`)

## Purpose

First impression for every visitor. Tells the story of what Flexion Labs is figuring out: the open questions we keep
running into, what answers each one so far, and the latest notes. Then hands visitors off to the commitment page and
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

- **When the page loads, then** the hero renders "Flexion Labs" as the page's only `<h1>`, followed by the hero
  paragraphs.
- **When there are questions, then** a "Questions we're exploring" section renders one `QuestionCard` per question in
  `order`: the question as an `<h3>` linking to `/questions/<slug>/`, its summary, its status, and a line naming the
  projects that answer it so far, each linked and with its stage tag. A link to `/questions/` follows.
- **When there are notes, then** a "Latest notes" section renders up to three `NoteCard`s, newest first, and a link to
  `/notes/`.
- **When the page loads, then** a "Learn more" section renders two side-by-side teasers, one linking to
  `/commitment/`, one linking to `https://flexion.us/`. The grid collapses to a single column below 48rem.
- **Every internal link** is built with `url(path, config.basePath)`, so preview builds link within the preview.
- The featured labs (`content/featured/`) and the stats strip are not rendered.

## Fallbacks

- A question that names no projects shows "Nothing yet." on its answers line.
- With no notes, the "Latest notes" section is omitted.
- With no questions, the section renders its heading and the link to the questions index.

## Tests

`tests/views/home.test.tsx` encodes each behavior above. `tests/build/smoke.test.ts` checks the built home page links
to every question, and `tests/a11y/pages.test.ts` scans it.
