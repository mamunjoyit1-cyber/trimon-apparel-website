# TRIMON APPAREL Public Website

Separate static site (Astro + Tailwind). Languages: English, Bengali, Italian.
Not connected to the TRIMON Business App or any Firebase project.

## Run on Mac
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # output in dist/

## Rules
- All text lives in `src/i18n/*.json`. Never hard-code text in pages.
- Brand colors live in `src/styles/global.css`.
- Future Business App link goes only through `src/lib/enquiry.ts`.
- Original logo files: `src/assets/logos-source/` (cleaned versions come in Phase 1).

## Deploy (GitHub Pages)
1. Create a GitHub repo named `trimon-apparel-website` and push this folder to `main`.
2. Repo Settings → Pages → Source: **GitHub Actions**.
3. (Optional) Settings → Secrets and variables → Actions → New secret `PUBLIC_WEB3FORMS_KEY` for the enquiry form.
4. Every push to `main` rebuilds and publishes: https://<user>.github.io/trimon-apparel-website/
5. The site is hidden from Google (`noindex`) until `PUBLIC_ALLOW_INDEX` is set to `'true'` in `.github/workflows/deploy.yml`.
Custom domain later: remove `BASE_PATH`, set `SITE_URL` to the domain.
