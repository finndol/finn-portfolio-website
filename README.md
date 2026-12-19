# finndollimore.com (portfolio-website)

Finn Dollimore's portfolio, rebuilt from Framer in [Astro](https://astro.build) using
[Lumos for Astro](https://lumosframework.com) (`npm create lumos@latest`), and hosted on
Cloudflare Workers (static assets).

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run cf:dev     # build, then serve dist/ through Wrangler like production
```

Read `LUMOS.md` before adding pages, components or styles.

## Where things live

- `src/data/site.ts` — projects, testimonials and YouTube videos. Add a project here and drop
  its images in `src/assets/images/projects/<slug>/` (`cover.jpg`, `01.jpg` desktop hero,
  `02.jpg` mobile hero, `03.jpg`+ gallery).
- `src/pages/` — home, `/projects`, `/projects/<slug>`, `/videos`, `/testimonials`, `/contact`.
- `src/components/content/` — the site's own blocks (hero, cards, contact form).
- `src/styles/base.css` — colour, type and spacing tokens.
- `public/_redirects` — redirects for old Framer URLs.

## Contact form

The form posts to `PUBLIC_CONTACT_ENDPOINT` (for example a Formspree form URL). Set it as a
build variable in Cloudflare. Without it, the form shows but does not send.

## Deploy on Cloudflare

1. Cloudflare dashboard → Workers & Pages → Create → Import a repository → pick this repo.
2. Build command `npm run build`, deploy command `npx wrangler deploy` (both default for Astro).
3. Each push to `main` deploys. Check the `*.workers.dev` URL against the live site.
4. Once DNS is on Cloudflare, add `finndollimore.com` and `www.finndollimore.com` as custom
   domains on the Worker (Settings → Domains & Routes).
