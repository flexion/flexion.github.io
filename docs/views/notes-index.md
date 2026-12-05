# Notes index (`/notes/`)

## Purpose

Lists every Labs note, newest first: the running record of what we tried and what we found. The primary navigation
and the home page's "All notes" link point here.

## Inputs

- `labs` — notes, sorted newest first by `loadLabs`.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** "Notes" renders as the `<h1>` with one sentence of introduction.
- **When there are notes, then** one `NoteCard` renders per note, newest first, each title an `<h2>`.

## Fallbacks

- No notes: the page says "No notes yet."

## Tests

`tests/views/labs-indexes.test.tsx`; the built page in `tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
