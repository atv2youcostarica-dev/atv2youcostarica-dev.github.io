# ATV2YOU

Premium ATV rentals and experiences in Nosara, Costa Rica. The bilingual Next.js site is exported as static files for GitHub Pages; rental requests are sent directly to ATV2YOU through WhatsApp.

## Local development

```bash
npm ci
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` if the canonical domain differs from `https://www.atv2you.com`. `NEXT_PUBLIC_BASE_PATH` is normally empty for local development.

## Static build

```bash
npm run typecheck
npm run build
```

Next.js exports the complete site to `out/`. The build uses `NEXT_PUBLIC_BASE_PATH` as both the Next.js base path and asset prefix. Set it to the repository path, for example `/atv2you`, when building manually for a project Pages site. GitHub Actions obtains the correct value from GitHub Pages configuration. For a custom domain, configure it in Pages and add its `CNAME` file under `public/`; Pages will then build with an empty base path.

## GitHub Pages publishing

1. Push this project to the repository's `main` branch.
2. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. Ensure Actions are enabled and the repository allows the workflow's `contents: read`, `pages: write`, and `id-token: write` permissions.
4. The `.github/workflows/deploy.yml` workflow builds `out/` and deploys it automatically on every push to `main`. A manual run is also available through **Actions → Deploy static site to GitHub Pages → Run workflow**.
5. To use a custom domain, configure it in **Settings → Pages** and commit the corresponding `public/CNAME` file.

The root URL redirects visitors to the English site; the language switcher keeps visitors on the equivalent English or Spanish page. Localized routes are statically generated with trailing slashes.

## Content and contact

- Copy and translations: `messages/en.json` and `messages/es.json`.
- ATV models and displayed rates: `src/lib/fleet/catalog.ts`.
- Photos and alt text: `src/config/media.ts` and the `media` message sections.
- Contact information and WhatsApp number: `src/config/site.ts`.
- Booking requests: `src/components/booking/booking-request-form.tsx`. The form validates the entered details in the browser and opens a prefilled `https://wa.me/` message; it does not reserve a vehicle or calculate/collect payment.
- Hero video: `public/videos/atv2you-hero.mp4`.

No database, API routes, online payment provider, or production Node.js server is required.
