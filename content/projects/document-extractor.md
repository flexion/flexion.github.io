---
title: Document Extractor
summary: A proof of concept that pulls data out of PDFs and images with optical character recognition (OCR) and AI models.
kind: tool
stage: experiment
people: [halprin, saquino0827, lrichardson-work, em-herrick, wesley-dean-gsa, samanthannoor, jillcfoley1]
order: 3
period:
  from: 2025-03
  to: 2025-05
links:
  - label: flexion/document-extractor
    url: https://github.com/flexion/document-extractor
    kind: repo
  - label: Flexion case study
    url: https://flexion.us/case-study/document-extraction-for-faster-processing/
    kind: case-study
---

## Where it came from

Document Extractor grew out of Flexion's work for GSA's Public Benefits Studio.

## What it does

Document Extractor takes an uploaded document, finds its key fields, and turns them into structured data that
another system could import. It has a Python backend and a web front end, and deploys to Amazon Web Services (AWS)
with Terraform.

## What we tried

The team compared four ways of reading text from images: Tesseract, PaddleOCR, EasyOCR and AWS Textract. They chose
Textract, which did best on structured data in their tests. They tested W-2s, 1099s and DD214s, as PDFs, as
screenshots, and as photos of clean and crumpled paper. Flexion's
[case study](https://flexion.us/case-study/document-extraction-for-faster-processing/) has more.

## Where it stands

A proof of concept. Its README says it is no longer being developed or maintained. The code is public.
