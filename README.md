# Engineering Portfolio Template

A personal portfolio site for engineers, built with **Astro**, **Bulma** and **Alpine.js** and run entirely in Docker.

- Sidebar navigation that highlights the section you're reading, plus an availability badge
- Home page sections: Hero, About, Experience, Awards, Projects and Contact
- A project archive page and a separate page for each project, written in Markdown
- Beige light theme and warm dark theme, with a toggle button
- Builds to static HTML; the production image serves it with nginx

All content is placeholder ("John Doe"). Replace it with your own: see [Customize](#customize).

| | Version |
|---|---|
| Astro | 6.4.2 |
| Bulma | 1.0.4 |
| Alpine.js | 3.15.12 |
| Sass | 1.100.0 |
| Node (inside Docker) | 22 (Astro needs ≥ 22.12) |

---

## Quick start

```bash
docker compose up dev
```

Open http://localhost:3000. Pages reload automatically when you save a file.

## Commands

| Task | Command | URL |
|---|---|---|
| Start the dev server | `docker compose up dev` | http://localhost:3000 |
| Build static files into `./dist` | `docker compose run --rm dev npm run build` | — |
| Run the production image (nginx) | `docker compose --profile prod up --build prod` | http://localhost:3000 |
| Reinstall dependencies after editing `package.json` | `docker compose up --build -V dev` | — |

---

## Customize

### 1. Basic setup

1. Put your name, links, about text, skills, experience and awards in `src/config.ts`.
2. Replace the example projects in `src/content/projects/` (see [Adding a project](#adding-a-project)).
3. Put your résumé at `public/cv.pdf`.
4. Set `site` in `astro.config.mjs` to your real URL. It's used for canonical links and social previews.

### Adding a project

Create one Markdown file per project in `src/content/projects/`. The fields are checked at build time, so a typo stops the build and shows an error instead of producing a broken card.

```md
---
title: My Project
summary: One or two sentences (max 320 characters).
category: avionics        # avionics | space | structures | robotics | software | testing
date: 2026-05-01          # used for sorting
period: 2025–2026         # optional, shown instead of the year
highlights:               # optional
  - EKF sensor fusion
  - 45 min endurance
achievement: 1st place, Some Competition   # optional trophy line
tags: [C, Embedded]       # tech stack
featured: true            # show on the home page
cover: ./my-project.png   # optional image placed next to the .md file
repo: https://github.com/you/my-project   # optional
demo: https://example.com                 # optional
draft: false              # true = only visible in the dev server
---

Write-up in Markdown…
```

The category labels are in `CATEGORIES` in `src/config.ts`. Their dot colours are the `--cat-*` variables in `src/styles/_tokens.scss`.

### Home-page sections

Each section is a component in `src/components/sections/`. To reorder or remove one, edit the list in `src/pages/index.astro`, then update `NAV` in `src/config.ts` so the sidebar matches.

### Colours and theme

All colours and fonts are CSS variables in `src/styles/_tokens.scss`.

- The site follows the visitor's light or dark OS setting. The moon/sun button overrides it, and the choice is remembered in `localStorage`.
- **Dark-only site:** copy the dark values into the first `:root` block and remove the toggle button from `src/components/Sidebar.astro`.

---

## Project structure

```
.
├── src/
│   ├── config.ts                 ← your data (name, links, about, skills, experience, awards)
│   ├── content/projects/*.md     ← one file per project
│   ├── content.config.ts         project fields, checked at build time
│   ├── components/
│   │   ├── sections/             Hero, About, Experience, Awards, Projects, Contact
│   │   ├── Sidebar.astro         navigation, availability badge, theme toggle
│   │   ├── ProjectCard.astro     project card on the home page
│   │   ├── Section.astro         shared section header
│   │   ├── DotList.astro         "• item • item" lists
│   │   ├── Icon.astro            inline SVG icons
│   │   └── Footer.astro
│   ├── layouts/BaseLayout.astro  <head>, sidebar and main page shell
│   ├── lib/
│   │   ├── alpine.js             all interactivity: menu, theme, scroll-spy, copy button
│   │   └── projects.ts           project sorting and filtering helpers
│   ├── pages/                    index, projects/ (archive + detail pages), 404
│   └── styles/
│       ├── global.scss           loads Bulma and the two files below
│       ├── _tokens.scss          ← colours and fonts
│       └── _site.scss            layout and components
├── public/                       favicon.svg, cv.pdf (add yours)
├── astro.config.mjs
├── docker-compose.yml            dev and prod services
├── Dockerfile.dev                Node image for the dev server
├── Dockerfile.prod               builds the site, then serves dist/ with nginx
└── nginx.conf                    page routing, 404 page and caching for production
```

---

## Deployment

`npm run build` produces a fully static site in `dist/`. You can deploy it in either of two ways:

- **Static host** (GitHub Pages, Netlify, Cloudflare Pages…): build with `docker compose run --rm dev npm run build` and upload `dist/`.
- **Container:** build the production image from `Dockerfile.prod`. It runs nginx as a non-root user on port 8080.

---

## Troubleshooting

**Hot reload doesn't pick up file changes** (common with Docker Desktop on Windows)
Add polling to `astro.config.mjs`, inside the `vite` block:

```js
server: { watch: { usePolling: true } },
```

**`npm ci` fails on Apple Silicon / ARM machines**
The lockfile may only contain Linux x64 builds of esbuild, rollup and sharp. Regenerate it once and commit it:

```bash
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD":/app -w /app node:22-slim npm install --package-lock-only
```

On Windows, leave out the `-u ...` part.

**Updated dependencies don't show up in the dev server**
The dev container keeps `node_modules` in its own volume. Recreate it with `docker compose up --build -V dev`.
