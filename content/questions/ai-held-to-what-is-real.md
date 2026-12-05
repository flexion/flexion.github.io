---
question: Can an AI assistant be held to what it has been told?
summary: An assistant that makes things up is worse than none, especially for public services. We want AI that helps people while staying within what it actually knows, and says so when it doesn't.
status: open
order: 3
projects: [iml]
notes: [2026-11-flexcars]
---

It's early. One approach looks promising: let the model speak only a small, declared vocabulary, and have the
program around it check every line. The model can draw only screens the program knows how to draw, and ask only for
data the program can supply. With nothing set up, it has nothing to say, so it says so.

We've written that approach down as a draft specification, IML. There is one implementation, an internal
prototype. We haven't settled on it, and we don't yet know how well it holds up outside the prototype it came
from.
