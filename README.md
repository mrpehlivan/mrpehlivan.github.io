# arifpehlivan.com

[Astro](https://astro.build) ile yapılmış kişisel site.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/
```

- Metinler (Türkçe, İngilizce, Almanca): `src/data/icerik.ts`
- Liman çizimi ve konteynerler: `src/components/Liman.astro`

Ana dala her push, `.github/workflows/yayinla.yml` ile siteyi yayınlar.
Bunun için GitHub'da Settings > Pages > Source ayarı "GitHub Actions" olmalı.
