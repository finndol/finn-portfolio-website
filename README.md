# finndollimore.com (finn-portfolio-website)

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

The form posts to `/api/contact`, handled by `worker/index.ts`, which emails the message with
Cloudflare Email Sending. It needs `forms.finndollimore.com` onboarded as a sending domain and
`CONTACT_TO` set as a Worker secret (a verified destination address). Until then the form
shows its error message instead of sending. `PUBLIC_CONTACT_ENDPOINT` overrides the endpoint.

## Deploy on Cloudflare

1. Cloudflare dashboard → Workers & Pages → Create → Import a repository → pick this repo.
2. Build command `npm run build`, deploy command `npx wrangler deploy` (both default for Astro).
3. Each push to `main` deploys. Check the `*.workers.dev` URL against the live site.
4. Once DNS is on Cloudflare, add `finndollimore.com` and `www.finndollimore.com` as custom
   domains on the Worker (Settings → Domains & Routes).
