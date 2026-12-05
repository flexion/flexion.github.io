# Question (`/questions/<slug>/`)

## Purpose

One page per question. Shows why the question matters to us, a short description of the related work, and the notes
and projects the question names.

## Inputs

- `question` — one item of the questions collection (`content/questions/<slug>.md`, parsed by
  `src/labs/questions.ts`).
- `labs` — projects and notes, used to resolve the slugs the question names.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** the header shows a link back to `/questions/`, the question as the page's only
  `<h1>`, and the summary. There is no status.
- **When the question has a body, then** it renders under "So far".
- **Then** "Notes" lists the notes the question names as `NoteCard`s (newest first), and "Projects" lists the
  projects it names as `ProjectCard`s, in the order the question names them. Cards use `<h3>`.

## Fallbacks

- An empty body omits "So far".
- No notes shows "No notes yet."; no projects shows "No projects yet."
- A slug that names no existing project or note fails the build (`loadQuestions`), so the page never shows a broken
  link.

## Tests

`tests/views/question.test.tsx`; `tests/build/questions.test.ts` for loading and references;
`tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts` for the built pages.
