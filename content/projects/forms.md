---
title: Forms
summary: Code for turning paper and PDF forms into accessible web forms, in two repositories, Forms Platform and Forms Lab.
kind: tool
stage: experiment
people: [danielnaab, ethangardner, kalasgarov, mpflex, JennyRichards-Flexion, jimmoffet, jasnakai, jonadecker]
order: 1
period:
  from: 2024-06
  to: 2026-04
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

## Where it came from

Forms Platform began at 10x, a venture studio in the General Services Administration (GSA). GSA stopped funding it in
May 2025, and Flexion carried the code on as flexion/forms. Forms Lab is a separate Flexion experiment that builds on
that work.

## What it does

Forms Platform lets program office staff build web forms in the browser without writing code. A form builder puts a
form together from tested interface patterns, and the public fills it in as a guided interview, a few questions at a
time.

Forms Lab tries large language models (LLMs) at several steps of converting a form. They pull the fields out of a
PDF, turn those fields into a form definition, and help a person fill in a form by conversation. Each form is a JSON
file kept in a git repository, so every change has a history and can be reviewed before it is published.

## What we tried

In Forms Lab, we compared ways of having a model pull the fields out of three government PDF forms: a pardon
application, the I-9 and the W-9. The best prompt we found rarely listed a field that wasn't there, but it missed
about a quarter of the real ones. Making the model call typed tools, instead of writing free-form JSON, did much
better at marking which fields hold sensitive information. One model summarized sections instead of listing fields,
and no prompt fixed that.

We also had a model draft a SNAP application from Wisconsin policy text alone, with no PDF to start from. With the
policy text, it drafted a 14-page form covering the same topics as a reference form. Without it, it produced one
bare page.

These scores compare against reference answers drafted by another model. The methods and full results are in the
[Forms Lab repository](https://github.com/flexion/forms-lab/tree/main/catalog/experiments).

## Where it stands

An experiment, not in use anywhere. Both repositories and both demos are public. Forms Lab is still being worked on;
Forms Platform's last changes were in spring 2026.
