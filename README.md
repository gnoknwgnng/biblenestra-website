# BibleNestra website

Static site for **biblenestra.com**: home page, Privacy Policy, Terms of Service, account deletion and support.
No framework and no dependencies; `build.mjs` writes plain HTML into `docs/`, which GitHub Pages serves.

## Pages

| URL | Used for |
|---|---|
| `/` | App home page (Google OAuth "Application home page", store listings) |
| `/privacy/` | Privacy Policy (Google OAuth, Google Play, App Store) |
| `/terms/` | Terms of Service |
| `/delete-account/` | Google Play "delete account" link |
| `/support/` | Support URL for the stores |

## Edit and build

- Company name, address, contact email, governing law, effective date and store links: `site.config.json`.
  An empty value shows a highlighted `[PLACEHOLDER]` on the pages.
- Legal text: `content/legal.js`. It is a copy of `backend/src/lib/legal.js` in the app repository, so edit it there
  and run `npm run sync-legal` (expects the app repo next to this one as `../biblenestra`).
- Home and support copy: `build.mjs`. Styles: `src/styles.css`. Images: `src/img/`.

```
npm run build     # writes docs/
npm run serve     # preview at http://localhost:4173
```

Commit `docs/` after building; the live site is whatever is in `docs/` on `main`.

## Hosting (GitHub Pages)

1. Repository › Settings › Pages › Source: **Deploy from a branch**, branch `main`, folder `/docs`.
2. Custom domain `biblenestra.com` (the build writes `docs/CNAME`), then tick **Enforce HTTPS** once the certificate is ready.
3. DNS for biblenestra.com:
   - `A @` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME www` → `<account>.github.io`
   - Leave the `clerk`, `accounts`, `clkmail`, `clk._domainkey`, `clk2._domainkey` and `_dmarc` records as they are.

The legal text is a draft that a lawyer should review before launch.
