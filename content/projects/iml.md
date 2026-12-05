---
title: IML (Interaction Markup Language)
summary: A draft specification for letting an AI model draw a screen and ask services for data by writing lines in a small, declared markup that the host checks.
kind: spec
stage: experiment
people: [dknesek, bdruth]
order: 10
draft: true
origin: IML came out of FlexCARS, a voice-and-screen assistant prototype built at Flexion. FlexCARS is the only implementation so far.
---

IML is the working name for a family of two small languages that an AI model writes, one line at a time, while it
talks with a person:

- **UIML** (User Interaction Markup Language): the model draws the screen from a fixed catalog of components, and
  hears what the person pressed.
- **SIML** (Service Interaction Markup Language): the model asks the organization's services for real data, from a
  catalog of the kinds of records they hold.

IML itself is the set of rules the two share: how a line is shaped, how the vocabulary is declared and taught to the
model, how events come back, and how a person says yes.

## The idea

Instead of letting a model write any interface or call any tool it likes, the program around it (the host) declares
a small vocabulary and teaches it to the model. The host reads every line defensively and never trusts the model to
be well-formed. The model may use only the names the catalog declares. And the model can never act as the person:
only the person's own press can say yes to something that needs it.

The specification says nothing about how any one system implements it, so a second, independent implementation is
possible.

## Status

- **One implementation.** FlexCARS, an internal prototype.
- **No version yet.** The specification says so itself. It changes as the prototype does.
- **Not yet public.** The specification lives in a private repository while we decide how to publish it.
- **Working name.** The name may change before it is published.
