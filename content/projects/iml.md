---
title: IML (Interaction Markup Language)
summary: A draft specification for how an AI model draws a screen and asks services for data, by writing lines in a small markup that the program around it checks.
kind: spec
stage: experiment
people: [dknesek, bdruth]
state: "A draft that still changes along with FlexCARS. Not public yet."
license: "Not decided"
order: 10
period: 2026-11
draft: true
origin: Doug Knesek wrote IML, with Brice Ruth, while building FlexCARS, a voice-and-screen assistant prototype at Flexion. FlexCARS is its only implementation.
---

IML is a working name for the rules shared by two small languages. A language model writes both, one line at a time,
while it talks with a person.

In UIML (User Interaction Markup Language), the model builds the screen from a fixed catalog of components and is told
what the person pressed. In SIML (Service Interaction Markup Language), the model asks an organization's services for
records.

The host program declares which names the model may use and teaches them to it. It checks every line the model writes
against that list. When an action needs a person's consent, only that person's own press
counts as a yes. The specification does not depend on FlexCARS, so someone else could implement it.

IML has no version number yet and changes along with FlexCARS. It is in a private repository while we decide how to
publish it, and the name could change before then.
