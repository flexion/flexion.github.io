---
title: Forms
summary: Code for turning paper and PDF forms into accessible web forms, in two repositories, Forms Platform and Forms Lab.
kind: tool
stage: experiment
people: [danielnaab, ethangardner, kalasgarov, mpflex, JennyRichards-Flexion, jimmoffet, jasnakai, jonadecker]
state: "An experiment, not in use anywhere. The code and both demos are public."
license: "Apache 2.0"
order: 1
period:
  from: 2024-06
  to: 2026-04
origin: Forms Platform began at 10x, a venture studio in the General Services Administration (GSA). GSA stopped funding it in May 2025, and Flexion carried the code on as flexion/forms. Forms Lab is a separate Flexion experiment that builds on that work.
links:
  - label: Forms Platform
    url: https://10x-forms.labs.flexion.us/
    kind: demo
  - label: flexion/forms
    url: https://github.com/flexion/forms
    kind: repo
  - label: Forms Lab (experiment)
    url: https://forms.labs.flexion.us/
    kind: demo
  - label: flexion/forms-lab
    url: https://github.com/flexion/forms-lab
    kind: repo
---

Forms Platform lets program office staff build web forms in the browser without writing code. A form builder puts a
form together from tested interface patterns, and the public fills it in as a guided interview, a few questions at a
time.

Forms Lab tries large language models (LLMs) at several steps of converting a form. They pull the fields out of a
PDF, turn those fields into a form definition, and help a person fill in a form by conversation. Each form is a JSON
file kept in a git repository, so every change has a history and can be reviewed before it is published.
