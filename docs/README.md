# WOW Superagency help articles

Markdown guides served by the Help Center at `/help`.

## Front matter

```md
---
title: Exporting invoices
description: How to download invoices from the client portal.
status: published
order: 10
category: customer-support
brands:
  - superagency
  - softwareWow
tags:
  - billing
keywords:
  - invoice
featured: false
---
```

Category slugs, brand `divisionId`s, and tags should match Strapi (`help-categories`, `superagency-divisions`, `help-tags`) when those types exist. Until then, categories come from `docs/help-categories.json` and brands come from Strapi divisions. Dashboard saves keep these extra front matter keys.

## Writing tips

Use short sections, numbered steps, and links to `/support` or `/quotation` when a human follow-up is needed.

Callouts use GitHub-style markers; the marker becomes the title: `> [!WARNING] Deleting is permanent`.
