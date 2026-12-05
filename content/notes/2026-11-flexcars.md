---
title: Can an assistant be held to what it has been told?
date: 2026-11-12
summary: We built a voice-and-screen assistant that may only draw from a fixed catalog and ask for real data, then wrote down the rules it follows as a specification.
question: Can an AI assistant that talks and draws screens be held to what is real, so that with nothing set up it says so instead of inventing?
status: exploring
people: [dknesek, bdruth]
projects: [iml]
draft: true
---

## What we did

We built FlexCARS, a prototype assistant you can talk to. As it answers, the model writes lines in a small markup
and the page renders each one from a fixed catalog of screen components. When it needs facts, it asks the services
set up for it through a second markup. It knows only what those services supply, the documents about its owner, and
what it has been told to remember. With nothing set up, it says so, and invents nothing.

A person arrives with a question and gets a screen shaped narrowly to answer it. Questions are kept, can be asked
again for a fresh answer, and a useful answer screen can be kept as a standing view.

Doug Knesek demoed it at Flexcelerate on 2026-11-12.

## What we found

_To be written by the people who built it. This preview leaves the findings blank rather than guessing at them._

## What came out of it

The rules FlexCARS follows became a specification of their own, IML (linked below), written so that any
system could implement it.

## What's next

- Decide how and where to publish the specification.
- See whether a second, independent implementation holds up, which would test whether the specification really
  stands apart from FlexCARS.
