# ATV2YOU

Premium ATV rentals and experiences in Nosara, Costa Rica. The bilingual Next.js site is exported as static files for GitHub Pages; rental requests are sent directly to ATV2YOU through WhatsApp.

## Local development

```bash
npm ci
npm run dev
```

The canonical URL defaults to `https://atv2youcostarica-dev.github.io`. Set `NEXT_PUBLIC_SITE_URL` in `.env.local` for local builds if needed. `NEXT_PUBLIC_BASE_PATH` is normally empty for local development.

## Static build

```bash
npm run typecheck
npm run build
```

Next.js exports the complete site to `out/`. The build uses `NEXT_PUBLIC_BASE_PATH` as both the Next.js base path and asset prefix. GitHub Actions obtains the correct value from GitHub Pages configuration; this `*.github.io` repository is served from the root path. For a custom domain, configure it in Pages, add the corresponding `CNAME` file under `public/`, and set the repository Actions variable `NEXT_PUBLIC_SITE_URL` to its `https://` URL. No custom domain is assumed by this configuration.

## GitHub Pages publishing

1. Push this project to the repository's `main` branch.
2. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. Ensure Actions are enabled and the repository allows the workflow's `contents: read`, `pages: write`, and `id-token: write` permissions.
4. The `.github/workflows/deploy.yml` workflow builds `out/` and deploys it automatically on every push to `main`. A manual run is also available through **Actions → Deploy static site to GitHub Pages → Run workflow**.
5. To use a custom domain, configure it in **Settings → Pages**, commit the corresponding `public/CNAME` file, and set the repository Actions variable `NEXT_PUBLIC_SITE_URL` to its `https://` URL. The workflow otherwise uses the provisional `*.github.io` URL.

The root URL redirects visitors to the English site; the language switcher keeps visitors on the equivalent English or Spanish page. Localized routes are statically generated with trailing slashes.

## Content and contact

- Copy and translations: `messages/en.json` and `messages/es.json`.
- ATV models and displayed rates: `src/lib/fleet/catalog.ts`.
- Photos and alt text: `src/config/media.ts` and the `media` message sections.
- Landing page photos: replace `public/images/hero.jpg` with the hero image (recommended 2400 × 1600 px, landscape, with clear space on the left for copy). The Honda photo is `public/images/2027-fourtrax-rancher-hero_red-1505x923.webp` (1505 × 923 px); it is already connected in `src/config/media.ts`. For a higher-resolution replacement, keep that filename and use at least 1800 × 1100 px with a transparent background.
- Contact information and WhatsApp number: `src/config/site.ts`.
- Booking requests: `src/components/booking/booking-request-form.tsx`. The form validates the entered details in the browser and opens a prefilled `https://wa.me/` message; it does not reserve a vehicle or calculate/collect payment.

No database, API routes, online payment provider, or production Node.js server is required.
