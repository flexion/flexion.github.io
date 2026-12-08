---
title: Reading tax forms and discharge papers from photos
summary: We compared four OCR tools on W-2s, 1099s and DD214s, from clean PDFs to photos of crumpled paper.
question: reading-real-uploads
for: GSA's Public Benefits Studio
sector: agency
period:
  from: 2025-03
  to: 2025-05
code: public
projects: [document-extractor]
order: 1
links:
  - label: flexion/document-extractor
    url: https://github.com/flexion/document-extractor
    kind: repo
  - label: Flexion case study
    url: https://flexion.us/case-study/document-extraction-for-faster-processing/
    kind: case-study
---

## What we built

Document Extractor. You upload a PDF or an image, and it finds the key fields and turns them into structured data
that another system could import.

## What we learned

We compared four ways of reading text from images: Tesseract, PaddleOCR, EasyOCR and AWS Textract. Textract did best
on structured data in our tests. We tested W-2s, 1099s and DD214s, as PDFs, as screenshots, and as photos of clean
and crumpled paper.

## What happened next

It stayed a proof of concept and is no longer being developed. The code is public, in the public domain.
