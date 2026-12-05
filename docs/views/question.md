# Question (`/questions/<slug>/`)

## Purpose

One page per open question. Shows why the question matters to us, where we've got to, what we tried, and what came
out of it, so a reader can tell a settled answer from a first attempt.

## Inputs

- `question` — one item of the questions collection (`content/questions/<slug>.md`, parsed by
  `src/labs/questions.ts`).
- `labs` — projects and notes, used to resolve the slugs the question names.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** the header shows a link back to `/questions/`, the question as the page's only
  `<h1>`, the summary, and the status with what that status means (`QuestionStatus` with `withPromise`).
- **When the question has a body, then** it renders under "What we think so far".
- **Then** "What we've tried" lists the notes the question names as `NoteCard`s (newest first), and "What came out of
  it" lists the projects it names as `ProjectCard`s, in the order the question names them. Cards use `<h3>`.

## Fallbacks

- An empty body omits "What we think so far".
- No notes shows "No notes written up yet."; no projects shows "Nothing yet."
- A slug that names no existing project or note fails the build (`loadQuestions`), so the page never shows a broken
  link.

## Tests

`tests/views/question.test.tsx`; `tests/build/questions.test.ts` for loading and references;
`tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts` for the built pages.
