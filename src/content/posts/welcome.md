---
title: Welcome to the new site
description: A short introduction to what you will find here and how often we plan to post.
date: 2026-10-17
author: Company Name
tags: [News]
---

This is an example post. Every Markdown file in `src/content/posts/` becomes a page at
`/blog/<file-name>/` and a card on the blog index and home page.

## Writing a post

Copy this file, change the frontmatter and write the body in Markdown. The frontmatter is validated by
`src/content.config.ts`, so a missing title or a malformed date stops the build with a clear error.

- `title` and `description` are required.
- `date` controls the order (newest first).
- `draft: true` hides the post in production builds.

> Images can go next to the Markdown file and be referenced with a relative path, including the `cover` field.
