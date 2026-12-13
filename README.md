# Hanamori Samui

Landing site for Hanamori — House of Japanese Flavors (Bo Phut, Koh Samui). Nuxt 4, static, EN / TH / RU.

```bash
npm install
npm run dev
npm run generate
```

Menu lives in `app/data/menu.json`, contacts in `app/data/site.ts`, UI strings in the `<i18n>` block of each component. Design notes and open items: see `CLAUDE.md`.

## Deploy (Cloudflare Pages)

- Framework preset: Nuxt.js (or none)
- Build command: `npm run generate`
- Build output directory: `dist`
- Node: 22 (`.nvmrc`)
- Custom domain: `hanamorisamui.com`; redirect `www` → apex in Cloudflare (Bulk Redirects or a Redirect Rule).

The production URL is set in `app/data/site.ts` (`site.url`). After the first deploy: add the site to Google Search Console and submit `/sitemap.xml`, and put the site URL into the Google Business Profile.
