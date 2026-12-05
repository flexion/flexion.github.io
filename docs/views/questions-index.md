# Questions index (`/questions/`)

## Purpose

Lists every question, so a reader can see the whole set and pick one.

## Inputs

- `questions` — the questions collection, sorted by `order`.
- `labs` — projects, to name the projects each question links to.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** "Questions" is the `<h1>`, followed by a short introduction.
- **Then** one `QuestionCard` per question renders in `order`, with the question as an `<h2>` linking to its page, the
  summary, and the projects it names with their stage tags.

## Fallbacks

- With no questions, only the heading and introduction render.

## Tests

`tests/views/question.test.tsx` (`QuestionsIndex`); `tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
