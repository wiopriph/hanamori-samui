# Hanamori Samui

Landing site for Hanamori — House of Japanese Flavors (Bo Phut, Koh Samui). Nuxt 4, static, EN / TH / RU.

```bash
npm install
npm run dev
npm run generate
```

Menu lives in `app/data/menu.json`, contacts in `app/data/site.ts`, UI strings in the `<i18n>` block of each component. Design notes and open items: see `CLAUDE.md`.

## Deploy (Cloudflare Workers, static assets)

Config: `wrangler.jsonc` (serves `.output/public`, `404.html` for unknown paths).

- Build command: `npm run generate`
- Deploy command: `npx wrangler deploy`
- Node: 22 (`.nvmrc`)
- Custom domain: `hanamorisamui.com` (Worker → Settings → Domains & Routes); redirect `www` → apex with a Redirect Rule.

The production URL is set in `app/data/site.ts` (`site.url`). After the first deploy: add the site to Google Search Console and submit `/sitemap.xml`, and put the site URL into the Google Business Profile.
