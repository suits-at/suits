# SUITS Portfolio

Astro-powered portfolio website for [suits.at](https://www.suits.at/).

## Requirements

- Node.js 24 (`.node-version` and `.nvmrc`)
- pnpm 12

## Setup

```bash
pnpm install
pnpm dev
```

The local development server normally runs at `http://localhost:4321/`.

## Commands

```bash
pnpm dev
pnpm check
pnpm build
pnpm preview
```

`pnpm build` runs `astro check` before building the static site.

TypeScript 7 is installed as `@typescript/native` and provides `pnpm exec tsc`.
The `typescript` dependency aliases Microsoft's `@typescript/typescript6` compatibility
package because `astro check` still requires the TypeScript 6 API.
The add-project script uses TypeScript 7's experimental native API; its version is
pinned until that API is stable.

## Project Structure

- `src/layouts/BaseLayout.astro`: shared document shell.
- `src/components`: reusable Astro components.
- `src/pages`: route files.
- `src/styles/global.css`: global styles and shared Tailwind component classes.
- `src/data`: structured site data.
- `src/content`: Markdown content.
- `public`: static assets.

## Content

- Projects/references: `src/data/projects.ts`
- Project screenshots and thumbnails: `public/images/projects` and legacy `public/images/uploads`
- Services: `src/data/services.ts`
- About/contact profile data: `src/data/profile.ts`
- About/contact page body copy: `src/content/pages`
- Footer social links: `src/data/social.ts`
- Imprint/privacy copy: `src/content/legal/impressum.md`

## Adding a Project

```bash
pnpm add-project -- --url https://example.com --title "Project Title" --date 2026
```

The script captures a screenshot, creates a thumbnail, stores both under `public/images/projects`, and inserts the project into `src/data/projects.ts`.

## Dark Mode

The site follows the system theme. The header toggle saves a different choice in `localStorage` (`theme`); switching back to the system theme removes it again. Colors are defined in `src/styles/global.css`, the browser UI colors in `src/lib/theme.ts`. Printouts always use the light theme.

## Map

The contact page shows a static map image, `public/images/map.webp`, with the SUITS logo placed over its center. The image was made from [basemap.at](https://basemap.at/) tiles (layer `bmaphidpi`, zoom 15, centered on 48.226668, 16.4225076) and has to be recreated if the address changes. The credit below the map is required by the license (CC BY 4.0).

## Agent Notes

For coding-agent workflow guidance, start with `AGENTS.md`. It includes repo conventions, verification expectations, and git hygiene notes for future maintenance work.
