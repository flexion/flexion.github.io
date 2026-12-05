---
title: Document Extractor
summary: A proof of concept that pulls data out of PDFs and images with optical character recognition (OCR) and AI models.
kind: tool
stage: experiment
people: [halprin, saquino0827, lrichardson-work, em-herrick, wesley-dean-gsa, samanthannoor, jillcfoley1]
state: "A proof of concept, no longer being developed. The code is public."
license: "Public domain (CC0)"
order: 3
period:
  from: 2025-03
  to: 2025-05
origin: Document Extractor grew out of Flexion's work for GSA's Public Benefits Studio.
links:
  - label: flexion/document-extractor
    url: https://github.com/flexion/document-extractor
    kind: repo
  - label: Flexion case study
    url: https://flexion.us/case-study/document-extraction-for-faster-processing/
    kind: case-study
---

Document Extractor takes an uploaded document, finds its key fields, and turns them into structured data that
another system could import. It has a Python backend and a web front end, and deploys to Amazon Web Services (AWS)
with Terraform. Its README says it is no longer being developed.
