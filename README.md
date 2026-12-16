# Ali Dorri portfolio

A static Astro portfolio with a project catalog, experience timeline, and downloadable CV.

## Preview locally

```powershell
npm ci
npm run dev
```

Open the local address Astro prints. To check a production build, run `npm run build` and then `npm run preview`.

## Edit the content

Use Portfolio Builder beside this checkout to edit projects, attach media, and preview the project pages. Keep each manifest in `src/projects/<slug>/project.json` and its images, videos, and captions in `public/project-media/<slug>/`. Use filenames for media references in the manifest. Astro serves this public directory during development and copies it into `dist/project-media/` for production. Project style overrides are in `public/project-style.css`.

Experience and contact information are in `src/portfolio.ts`. The homepage introduction and reel are in `src/pages/index.astro`.

## Publish on GitHub Pages

This project publishes from the `master` branch of [Ali-Dorri.github.io](https://github.com/Ali-Dorri/Ali-Dorri.github.io) to [ali-dorri.github.io](https://ali-dorri.github.io/). GitHub Pages uses **GitHub Actions** as its source. Push to `master` to deploy updates, or run **Deploy portfolio** from the **Actions** tab.

Persepolis media comes from Ali's original capture. Other game imagery comes from publisher listings on Google Play, DIW Game Studio's project page, or archived store screenshots. Project pages link to the corresponding listings.
