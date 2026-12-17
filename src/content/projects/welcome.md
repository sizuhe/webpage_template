---
title: Portfolio website refresh
description: A sample case study showing how to document a project from brief to outcome.
date: 2026-10-17
client: Personal project
tags: [Design, Development]
---

This is an example project. Each Markdown file in `src/content/projects/` becomes a detail page at
`/projects/<file-name>/` and can appear as a card on the projects index and home page.

## Writing a project

Copy this file, update the frontmatter and describe the project in Markdown. The frontmatter is
validated by `src/content.config.ts`, so missing required fields or malformed dates fail the build.

- `title` and `description` are required.
- `date` controls the default newest-first ordering.
- `client`, `tags`, `cover` and `coverAlt` are optional presentation details.
- `draft: true` hides the project in production builds.

Place image files alongside the Markdown entry and reference them with a relative path in `cover`.
