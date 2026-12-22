# arifpehlivan.com

Personal site built with [Astro](https://astro.build).

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/
```

- Copy (Turkish, English, German): `src/data/content.ts`
- Harbour scene and containers: `src/components/Harbor.astro`

Every push to `master` deploys the site through `.github/workflows/deploy.yml`.
This needs Settings > Pages > Source set to "GitHub Actions" on GitHub.
