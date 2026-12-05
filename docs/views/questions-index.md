# Questions index (`/questions/`)

## Purpose

Lists every question we're exploring, so a reader can see the whole set and pick one.

## Inputs

- `questions` — the questions collection, sorted by `order`.
- `labs` — projects, to name what answers each question.
- `config` — base path, build time.

## Behavior

- **When the page loads, then** "Questions we're exploring" is the `<h1>`, followed by a short introduction.
- **Then** one `QuestionCard` per question renders in `order`, with the question as an `<h2>` linking to its page, the
  summary, the status, and the projects that answer it so far with their stage tags.

## Fallbacks

- With no questions, only the heading and introduction render.

## Tests

`tests/views/question.test.tsx` (`QuestionsIndex`); `tests/build/smoke.test.ts` and `tests/a11y/pages.test.ts`.
