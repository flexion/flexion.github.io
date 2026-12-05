# Labs content: projects and notes

Two content collections (see `content-collections.md`) describe Labs work. `src/labs/model.ts` holds their schemas.

## Projects: `content/projects/<slug>.md`

Something durable people can use or read. Pages at `/projects/<slug>/`.

| Field | Required | Meaning |
|---|---|---|
| `title` | yes | Name |
| `summary` | yes | One sentence: what it is and who it is for |
| `kind` | yes | `product`, `tool`, `spec` or `pattern` |
| `stage` | yes | `playground`, `experiment`, `incubating`, `supported` or `retired`. Each stage's promise is shown on the page (`STAGE_PROMISES`) |
| `people` | no | GitHub logins of everyone who contributed, shown after "Contributors:" |
| `links` | no | `{label, url, kind}` with kind `demo`, `repo`, `case-study` or `doc` |
| `origin` | no | One sentence on where it came from |
| `period` | no | When the bulk of the work was done, coarsely: a month (`2026-11`) or `{ from: 2024-06, to: 2026-04 }`. Judge it from where most commits fall, not the latest commit. Shown as "November 2026", "March–May 2025" or "2024–2026" |
| `order` | no | Sort order on lists (default 999) |
| `draft` | no | `true` shows a notice that the people named have not reviewed it yet |

The body is markdown, rendered on the project page.

## Notes: `content/notes/<YYYY-MM>-<slug>.md`

A dated write-up: written once, then left as a record. Pages at `/notes/<slug>/`, newest first.

| Field | Required | Meaning |
|---|---|---|
| `title` | yes | Often the question, in plain words |
| `date` | yes | `YYYY-MM-DD` |
| `summary` | yes | One sentence |
| `question` | no | The question the work set out to answer |
| `status` | yes | `exploring`, `paused` or `concluded` |
| `people` | no | GitHub logins |
| `projects` | no | Project slugs; the build fails if one does not exist |
| `draft` | no | As for projects |

Suggested body sections: What we did, What we found, What came out of it, What's next.

## Views

- `src/pages/labs/project.tsx`: header (kind, title, summary, stage with its promise, byline, draft notice), body,
  where it came from, links, and the notes that name the project.
- `src/pages/labs/note.tsx`: header (date, status, title, summary, byline, draft notice), the question, body, and the
  projects it names.
- Cards for index pages: `ProjectCard` and `NoteCard` in `src/design/components/item-card/`.
