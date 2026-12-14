# Hanamori Samui — landing site

One-page site for **Hanamori — House of Japanese Flavors**, a Japanese restaurant in Bo Phut, Koh Samui (owner: Ben, a friend of the developer). Goal: a phone-first landing with menu, contacts and directions, styled like the restaurant's interior.

## Stack

- Nuxt 4 (`app/` directory), static generation (`npm run generate` → `.output/public`).
- `@nuxtjs/i18n`, strategy `prefix_except_default`: `/` = EN, `/th`, `/ru`. No browser-language redirect.
- Lint: `eslint.config.js` re-exports `@wiopriph/eslint-config` (github:wiopriph/nuxt4-eslint-config). SFC block order is script, i18n, template, style. Styles (`.css` and `<style>` in `.vue`) go through Stylelint (`stylelint.config.js`, `@stylistic/stylelint-config`): 2-space indent, one declaration per line, blank line between rules, single quotes. Run `npm run lint` before committing.
- Plain scoped CSS + tokens in `app/assets/css/main.css`. No UI kit, no Tailwind — keep it that way unless asked.
- Hosting: Cloudflare Workers static assets (`wrangler.jsonc`, deploy `npx wrangler deploy`), domain `https://hanamorisamui.com` (set once in `app/data/site.ts` → `site.url`; `nuxt.config.ts` reads it for `i18n.baseUrl`). Build `npm run generate`, output `.output/public`. Pages are emitted as `/ru.html`, `/th.html` (`autoSubfolderIndex: false`) so URLs have no trailing slash.

## Where things live

| What | Where |
|---|---|
| Contacts, hours, address, links | `app/data/site.ts` (single source of truth) |
| Menu: categories, items, prices, per-locale descriptions | `app/data/menu.json` |
| UI strings | `<i18n lang="json">` block right after `<script>` in each component/page (en, th, ru), read with `const { t } = useI18n({ useScope: 'local' })`. No global locale files; a string shared by two components is duplicated in both. |
| Design tokens and shared classes (`.btn`, `.glow`, `.eyebrow`, `.title`) | `app/assets/css/main.css` |
| Sections | `app/components/*Section.vue`, `SiteHero.vue`, `SiteFooter.vue` |
| 404 / error page | `app/error.vue` — language is taken from the URL prefix; served through the generated `404.html` (rendered client-side) |
| Photos (WebP, max 1600px, plus a `-640.webp` phone variant of each) | `public/images/`, registered in `app/data/images.ts`; always render through `photo(name)` + `sizes` |

Menu item **names stay in English/romaji in every locale** (Sake Maki, Ebi Tempura); only descriptions, category titles and notes are translated.

## Design language

The site should feel like the room: dark walnut, warm low light, a long counter.

- **Ground**: near-black warm brown `--ground #14100c`; alternate sections use `--panel #1b140f`.
- **Type colour**: pale gold (`--gold`, `--gold-bright`) like the brass letters on the facade sign; body `--text`, secondary `--muted`.
- **Amber glow** (`.glow`): a 3px amber line with a soft shadow. It stands for the LED strip under the counter. Use it under the hero and under key images, sparingly.
- **Section divider** (`SectionDivider.vue`): hairline + small logo mark on the seam between sections. The earlier slat and tile pattern strips were removed as too heavy — do not bring pattern bands back.
- **Teal** (`--teal`) is the only cold accent, used for eyebrows. Do not add other accent colours.
- **Fonts**: Cormorant Garamond (headings, logo wordmark in caps with wide tracking), Manrope (body). Thai falls back to Noto Serif Thai / Noto Sans Thai.
- **Logo**: wordmark `HANAMORI` + Ben's sakura mark: four cream petals, one pink, dark stamens. `SakuraMark.vue` is the simplified small-size version; the full drawing is `public/sakura.svg`. Favicon and app icons (`public/favicon.svg|ico`, `apple-touch-icon.png`, `icon-192/512.png`, `icon-maskable-512.png`, `site.webmanifest`) show the mark on the dark ground `#14100c`; regenerate them from the same drawing if the logo changes. Tagline: "House of Japanese Flavors".
- **No** wood-texture images as backgrounds, no gradients washes, no rounded "card" UI, no emoji, no drop shadows other than the amber glow. Corners are square.
- Photos carry the mood; keep them dark and warm. Aspect ratios: signature dishes 4:3, gallery 3:4, about 4:5.

Design reference (canvas mockup the code was built from): https://claude.ai/artifact/UbH9RF25qKSMCr3Bgfpydy

## Mobile behaviour (single breakpoint: `max-width: 760px`)

- Header: logo + language switcher only; section links are hidden.
- `MobileBar.vue`: fixed bottom bar (Menu / WhatsApp / Route), slides in after the hero is scrolled away. Footer reserves space for it; safe-area insets are respected.
- Menu: category tabs are sticky (`position: sticky`) and scroll horizontally; the active tab follows scroll via IntersectionObserver. Signature dishes are a scroll-snap strip. Dotted leaders are hidden.
- Gallery is 2 columns; all action buttons are full width; every tap target is ≥ 44px.
- When adding a photo: export a 1600px and a 640px WebP, add it to `images.ts`, set `width`/`height` through `photo()` so there is no layout shift.
- Thai fonts load only on `/th` (see `app.vue`).

## SEO

- Per-locale `title` / `description` / `ogAlt` live in the `<i18n>` block of `app/pages/index.vue`. Keep titles ≤ 60 chars, descriptions ≤ 155.
- Canonical, hreflang alternates, `og:url`, `og:locale` come from `useLocaleHead()` in `app.vue` (needs `site.url`).
- JSON-LD `Restaurant` with the full `Menu` is built in `index.vue` from `site.ts` + `menu.json`, in the page language. Change data there, never hand-edit the JSON-LD.
- `public/sitemap.xml` and `public/robots.txt` are hand-written static files: three URLs with hreflang. **Update them when a page or locale is added**, and bump `lastmod` on content changes.
- `public/og.jpg` (1200×630) is the share image for all locales.
- `public/_headers` sets Cloudflare caching and basic security headers.
- Not in schema yet (no data): aggregate rating.

## Priorities

1. Mobile first: most visitors arrive from Google Maps on a phone. Check every change at 390px wide.
2. Three actions must always be one tap away: view menu, book on WhatsApp, get directions.
3. Speed: static HTML, lazy images, no heavy JS. Menu is text (indexable), never a PDF or image.
4. Accessibility: real links/buttons, alt text in all locales, contrast ≥ 4.5:1.

## Open items (need Ben)

- Menu and prices are **placeholders taken from Benzo** (Ben's other restaurant, overlapping menu). Replace with the real Hanamori menu when Ben sends it. Fusion sushi prices were read from a blurry photo — verify.
- Signature dish names (`signature.*` in `MenuSection.vue`) are working names based on photos.
- Confirm WhatsApp is on 098 321 6737 and the house number in the address (`32/1 Moo 4`).
- Thai copy was machine-written — needs a native read-through.
- About section: second paragraph from Ben (chef, fish sourcing).
- Sake & drinks category: add when there is a list.
- More and better dish photos; current ones are a mix of pro shots and phone photos.

## Ideas not built yet

- `@nuxt/image` for responsive sizes; self-hosted fonts via `@nuxt/fonts`.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static build to .output/public
npm run lint       # ESLint + Stylelint (lint:js / lint:css separately)
npm run lint:fix   # autofix both
```

Default branch: `master`. Remote: https://github.com/wiopriph/hanamori-samui
