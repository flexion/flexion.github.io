---
title: "FlexCARS: a voice assistant prototype"
date: 2026-11-12
summary: Doug Knesek built FlexCARS, an assistant that answers spoken questions by drawing screens, and demoed it at Flexcelerate.
status: exploring
people: [dknesek, bdruth]
projects: [iml]
draft: true
---

FlexCARS is a prototype assistant that Doug Knesek built at Flexion, with Brice Ruth. You ask it a question by voice
or by typing. It answers out loud and builds a screen for that question.

The screen is made from a fixed set of components. The model picks components by writing short lines of markup, and
the page draws them. When the model needs facts, it asks the services connected to FlexCARS through a second markup.
It works only from what those services return, documents about its owner, and things it has been asked to remember.
If no services are connected, it says so.

Questions are saved, so you can ask one again later and get a fresh answer. You can also keep an answer screen as a
standing view.

Doug demoed FlexCARS at Flexcelerate on 2026-11-12.

Doug and Brice wrote the rules FlexCARS follows as a separate specification, the Interaction Markup Language (IML).
The specification does not depend on FlexCARS, so another system could implement it.

Next, they will decide how and where to publish the specification.
