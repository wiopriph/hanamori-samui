# Hanamori Samui

Landing site for **Hanamori - House of Japanese Flavors**, a Japanese restaurant in Bo Phut, Koh Samui.
One static page with menu, contacts and directions in English, Thai and Russian.

## Stack

- Nuxt 4 with static generation, `@nuxtjs/i18n` (`/` EN, `/th`, `/ru`)
- Plain scoped CSS with design tokens, no UI kit
- ESLint (`@wiopriph/eslint-config`) and Stylelint (`@stylistic/stylelint-config`)
- Hosting: Cloudflare Workers static assets

## Requirements

Node 24 (see `.nvmrc`):

```bash
nvm use
```

## Commands

```bash
npm install         # dependencies, then nuxt prepare
npm run dev         # dev server at http://localhost:3000
npm run generate    # static build to .output/public
npm run preview     # serve the built site
npm run lint        # ESLint + Stylelint
npm run lint:fix    # autofix both
```

`npm run lint:js` and `npm run lint:css` run the linters separately.

## Project layout

| What | Where |
|---|---|
| Contacts, hours, address, links, site URL | `app/data/site.ts` |
| Menu: categories, items, prices, translations | `app/data/menu.json` |
| Photos (WebP, 1600px + `-640.webp`) | `public/images/`, registered in `app/data/images.ts` |
| Sections | `app/components/*Section.vue`, `SiteHero.vue`, `SiteFooter.vue` |
| UI strings | `<i18n lang="json">` block in each component, right after `<script>` |
| Design tokens and shared classes | `app/assets/css/main.css` |
| SEO meta, JSON-LD | `app/pages/index.vue` |
| Sitemap, robots, share image, headers | `public/` |

Design rules, content notes and open items are in `CLAUDE.md`.

## Code style

- SFC block order: `script`, `i18n`, `template`, `style`.
- Elements whose whole content is one expression use `v-text` instead of `{{ }}`.
- One CSS declaration per line, 2-space indent.
- Run `npm run lint` before committing.

## Deploy

Config: `wrangler.jsonc` (serves `.output/public`, `404.html` for unknown paths).

```bash
npm run generate
npx wrangler deploy
```
