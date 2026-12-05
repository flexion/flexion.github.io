# Notes index (`/notes/`)

## Purpose

Lists every note, newest first, so a reader can follow what we've tried over time.

## Inputs

- `labs` — notes, already sorted newest first by `loadLabs`.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** "Notes" is the `<h1>`, followed by a sentence on what a note is.
- **Then** one `NoteCard` per note renders, newest first, each title an `<h2>` linking to `/notes/<slug>/`.

## Fallbacks

- With no notes, the page says "No notes yet."

## Tests

`tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
