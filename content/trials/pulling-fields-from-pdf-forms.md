---
title: Pulling the fields out of a PDF form
summary: We compared ways of having a model list the fields in three government PDF forms.
question: building-forms-without-code
for: Flexion's own work, in Forms Lab
sector: flexion
period: 2026-04
code: public
projects: [forms]
order: 5
links:
  - label: Forms Lab experiments
    url: https://github.com/flexion/forms-lab/tree/main/catalog/experiments
    kind: repo
---

## What we built

A set of experiments that ask a language model to read a PDF form and list its fields, run against three forms: a
pardon application, the I-9 and the W-9.

## What we learned

The best prompt we found rarely listed a field that wasn't there, but it missed about a quarter of the real ones.
Making the model call typed tools, instead of writing free-form JSON, did much better at marking which fields hold
sensitive information. One model summarized sections instead of listing fields, and no prompt fixed that.

These scores compare against reference answers drafted by another model, not by people.

## What happened next

The experiments, methods and full results are public in Forms Lab.
