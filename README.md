# Astro Website Template

A static website template built with **Astro**, **Bulma**, **Alpine.js** and **Sass**. Docker Compose provides development, build and production-preview environments.

The repository is organized so page structure, reusable UI, site-wide settings, styles and structured Markdown collections can be changed independently. Use this README as a map of those relationships and the commands for working with them; site-specific material belongs in the source files, not here.

| Tool | Version |
|---|---|
| Astro | 6.4.2 |
| Bulma | 1.0.4 |
| Alpine.js | 3.15.12 |
| Sass | 1.100.0 |
| Node (Docker) | 22 |

Dependency versions are pinned in `package.json` and `package-lock.json`. Astro 6 requires Node 22.12 or newer.

---

## Quick start

```bash
docker compose up dev
```

Open <http://localhost:3000>. The development server watches the mounted source tree and refreshes the browser as files change.

## Commands

| Task | Command | Result |
|---|---|---|
| Start development server | `docker compose up dev` | <http://localhost:3000> |
| Build static output | `docker compose --profile build run --rm build` | Writes `dist/` |
| Preview production image | `docker compose --profile prod up --build prod` | <http://localhost:3000> |
| Rebuild dev image and dependency volume | `docker compose up --build -V dev` | Reinstalls packages |
| Stop running services | `docker compose down` | Stops Compose services |

The equivalent local Node workflow is `npm ci`, `npm run dev`, `npm run build` and `npm run preview`.

---

## Repository map

```text
.
├── src/
│   ├── components/          Reusable interface components
│   ├── config.ts            Shared site settings and navigation
│   ├── content/
│   │   ├── projects/        Markdown collection entries
│   │   └── sections/        Home-page section components
│   ├── content.config.ts    Collection loader and validation schema
│   ├── layouts/             Shared page shell
│   ├── lib/                 Collection helpers and browser interactions
│   ├── pages/               File-based routes
│   ├── plugins/             Markdown processing extensions
│   └── styles/              Sass entry point, tokens and partials
├── public/                  Static files copied to the build output
├── scripts/                 Local utility scripts
├── astro.config.mjs         Astro, Vite and Markdown configuration
├── docker-compose.yml       Development, build and preview services
├── Dockerfile.dev           Development image
├── Dockerfile.prod          Static build and nginx runtime stages
└── nginx.conf               Production static-file server configuration
```

---

## How the application is organized

Astro turns files in `src/pages/` into routes. The home page assembles its sections and wraps them in the shared layout; project pages are generated from the Markdown collection. Shared components, site configuration, interaction code and styling live in separate directories.

### Main files and relationships

- `src/pages/index.astro` assembles the home page by importing section components.
- `src/pages/` defines routes. The project index reads the collection; `src/pages/projects/[...id].astro` generates a page for each collection entry.
- `src/layouts/BaseLayout.astro` supplies the document head, global styles, sidebar, page slot and footer. Pages use it to share the site shell.
- `src/content/sections/` contains the home-page section components. Change their order in `index.astro`.
- `src/components/` contains reusable interface components used by pages, sections and the layout.
- `src/config.ts` centralizes site-wide settings, navigation, fonts and other values used by multiple components. Navigation IDs must match the corresponding section IDs on the home page.
- `src/content/projects/` contains the Markdown entries used to generate collection pages.
- `src/content.config.ts` defines the collection loader and validates its frontmatter. Update this schema when changing the collection's data shape.
- `src/lib/projects.ts` contains shared collection queries and ordering logic used by the home and collection pages.
- `src/lib/alpine.js` contains client-side interactions. Astro components provide the markup and Alpine attributes that connect to these behaviors.
- `src/plugins/` contains Markdown rendering extensions configured in `astro.config.mjs`.
- `src/styles/global.scss` loads Bulma and the site's Sass files. `_variables.scss` and `_colors.scss` hold shared design tokens; `_site.scss` and `site/` hold site-specific styling.
- `public/` is copied into the generated site as-is. Put static files there when they do not need to be imported or transformed by Astro.

### Adding or changing code

- Add a route as an Astro file under `src/pages/`. Import `BaseLayout` when it should use the shared page shell.
- Add or change a home-page section in `src/content/sections/`, then import it in `src/pages/index.astro`. If it should appear in sidebar navigation, keep its section ID and the corresponding entry in `NAV` in `src/config.ts` in sync.
- Put reusable UI in `src/components/` rather than duplicating markup across pages.
- Keep collection data definitions in `src/content.config.ts` and shared collection access in `src/lib/`. Astro validates entries against the schema during development/build.
- Put component styles in the existing Sass structure and use the shared tokens where practical.
- Update `astro.config.mjs` for Astro/Vite or Markdown processing configuration. Set its `site` value to the deployed base URL so canonical URLs are correct.

### Styling and theme

`src/styles/global.scss` is the Sass entry point. Edit `_colors.scss` and `_variables.scss` for shared color and typography tokens, and use the files in `site/` for layout and component styles. Font families and weights are configured in `FONTS` in `src/config.ts`.

The initial theme follows the operating system unless a saved choice exists. The sidebar toggle switches themes and stores the choice in `localStorage`; its behavior is implemented in `ToggleTheme.astro` and initialized by `BaseLayout.astro`.

---

## Docker and build setup

- `Dockerfile.dev` installs dependencies and runs Astro's development server as the unprivileged `node` user.
- `docker-compose.yml` mounts the repository into the dev container, keeps `node_modules` in a separate volume, and maps host port `3000` to Astro's port `4321`.
- `Dockerfile.prod` has a Node build stage that runs `npm ci` and `npm run build`, followed by an unprivileged nginx runtime stage that serves `dist/` on port `8080`.
- The Compose `build` profile runs the build stage with the repository mounted, so the generated `dist/` is available on the host. The `prod` profile runs the nginx image; its container uses a read-only filesystem with limited privileges.
- `nginx.conf` configures static-file routing, 404 handling, compression and long-lived caching for Astro's hashed assets.

For static hosting, run the build command and publish the resulting `dist/` directory. For container hosting, build and run the production image using the `prod` Compose service.

---

## Troubleshooting

**File changes are not detected in Docker Desktop:** Enable polling in the `vite` section of `astro.config.mjs`:

```js
server: { watch: { usePolling: true } },
```

Alternatively, uncomment `CHOKIDAR_USEPOLLING=true` in the `dev` service in `docker-compose.yml`.

**Dependencies changed but the dev container still uses the old install:** Rebuild the image and recreate its dependency volume:

```bash
docker compose up --build -V dev
```
