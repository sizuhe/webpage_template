# Webpage development guide
This guide explains how to develop, build, and deploy your Astro site using Docker.



## Project overview
The Docker setup includes three separate services:

| Service | Purpose | Port | Command |
|---------|---------|------|---------|
| **dev** | Development with hot reload | 3000 | `docker compose up dev` |
| **build** | Create production build | - | `docker compose run --rm build` |
| **prod** | Preview production site | 3001 | `docker compose --profile prod up prod` |


### Structure
```bash
webpage_astro/
├── src/
│   ├── components/          # Reusable Astro components
│   │   ├── Navbar.astro
│   │   └── Footer.astro
│   ├── layouts/             # Templates for page structures
│   │   └── Layout.astro
│   ├── pages/               # Individual pages (auto-routed)
│   │   └── index.astro
│   ├── styles/              # SCSS files for styling
│   │   └── global.scss
│   └── public/              # Static assets (images, fonts, etc)
├── astro.config.mjs         # Astro configuration
├── package.json             # Project dependencies and scripts
├── Dockerfile.dev           # Docker configuration for development
├── Dockerfile.prod          # Docker configuration for production build
├── docker-compose.yml       # Docker compose configuration
└── README.md                # Guide documentation 
```



## Workflow
### Build
To create the Docker images and also generate the `package-lock.json` file, run the following command in your terminal:
```bash
docker compose run --rm dev npm install --package-lock-only
```

> If you want to update packages you must change the `npm ci` command inside the `Dockerfile.dev` file to `npm install` and then run the above command again to update the `package-lock.json` file with the new versions.


### Development
To create or run the developing environment, run the following command in your terminal, then open `http://localhost:3000` in your browser to see your site:
```bash
docker compose up dev
```


### Production
The following command creates an optimized production build of your site on `./dist/` folder. It compiles your source code into static files, minifies assets, and prepares everything for deployment:
```bash
docker compose run --rm build
```

> After running this command, the `dist/` folder in your project directory will contain the production-ready version of your site, which you can deploy to any static hosting service.


### Previewing the Production Build
After building, you can preview the production-optimized version locally to ensure everything works as expected before deploying, accessing it at `http://localhost:3001`:
```bash
docker compose --profile prod up prod
```



## Addons
### Interactivity
Use Alpine.js directives in your HTML:
```html
<div x-data="{ open: false }">
  <button @click="open = !open">Toggle</button>
  <div x-show="open">Hidden content</div>
</div>
```


### Reusable components
Add `.astro` files to `src/components/`:
```astro
---
// src/components/MyComponent.astro
interface Props {
  title: string;
}

const { title } = Astro.props;
---

<div class="my-component">
  <h2>{title}</h2>
  <slot />
</div>
```



---



# Additional info
## Best practices
1. **Always test production build locally before deploying**
   ```bash
   docker compose run --rm build
   docker compose --profile prod up prod
   ```

2. **Keep dev and prod environments separate**
   - Dev = `localhost:3000` (unoptimized, for development)
   - Prod = `localhost:3001` (optimized, for testing and deployment)

3. **Check dist/ folder size**
   ```bash
   du -sh dist/
   ```
   Typical Astro site: 50-200 KB

4. **Use environment variables for different configs**
   ```javascript
   // astro.config.mjs
   const isProduction = process.env.NODE_ENV === 'production';
   ```

5. **Monitor build logs for warnings**
   ```bash
   docker compose run --rm build 2>&1 | grep -i warning
   ```



## Quick commands
```bash
# Start development
docker compose up dev

# Build for production
docker compose run --rm build

# Preview production build
docker compose --profile prod up prod

# Stop all services
docker compose down

# View logs
docker compose logs -f dev

# Rebuild Docker image
docker compose build --no-cache dev
```



---



# References
- [Bulma framework](https://bulma.io/)
- [Astro - Installation guide](https://docs.astro.build/en/install-and-setup/)
- [Astro - Project structure](https://docs.astro.build/en/basics/project-structure/)
- [Astro - Cloudflare deployment](https://docs.astro.build/en/guides/deploy/cloudflare/)
- [Astro - Components](https://docs.astro.build/en/basics/astro-components/)
