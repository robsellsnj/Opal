# Opal Villa

Marketing site for Opal Villa, a 3-bedroom vacation rental in Noord, Aruba, under the Aruba Rentals brand.

The approved page lives at `/` and also at `/opal/`. Home details are listed in `lib/homes.ts` so a second Noord villa can be added later as its own page. When that second home is published, change `app/page.tsx` to a brand index that lists every home in the catalog.

This is a static export. GitHub Actions builds it and publishes the `out` folder to GitHub Pages.

## Inquiries

There is no booking engine and no payment collection. The primary button opens a pre-filled email to the owner. Guests can also book on VRBO.

## Custom domain

The site is configured for `myopalvilla.com`. Asset paths are rooted at `/`, which is correct for that domain.

The live site is published at https://myopalvilla.com.

Deploy check: 2026-12-31.

DNS at the registrar:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `robsellsnj.github.io` |

## Local

```bash
npm install
npm run build
npm start
```
