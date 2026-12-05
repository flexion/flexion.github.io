---
question: Can we limit an AI assistant to the screens and data we give it?
summary: An assistant that makes things up can mislead people. That matters more when the assistant speaks for a public service.
order: 3
projects: [iml]
notes: [2026-11-flexcars]
---

FlexCARS is a prototype assistant built at Flexion. You talk to it, and it answers out loud and on screen. The model
can only use screen components from a fixed list, and it gets facts only by asking services that the program has set
up for it. The program checks every line the model writes. With no services set up, the assistant says it has
nothing to go on.

Doug Knesek, with Brice Ruth, wrote these rules down as a draft specification called IML (Interaction Markup
Language). FlexCARS is the only implementation. The specification has no version yet and is in a private repository.
