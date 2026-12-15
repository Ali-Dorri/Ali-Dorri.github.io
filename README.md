# Ali Dorri portfolio

A static Astro portfolio with three project pages and a downloadable CV.

## Preview locally

```powershell
npm ci
npm run dev
```

Open the local address Astro prints. To check a production build, run `npm run build` and then `npm run preview`.

## Edit the content

Project copy and contact details are in `src/portfolio.ts`. The homepage introduction is in `src/pages/index.astro`. Project media lives in `public/media`, and the downloadable CV is `public/Ali-Dorri-CV.pdf`.

## Publish on GitHub Pages

This project publishes from the `master` branch of [Ali-Dorri.github.io](https://github.com/Ali-Dorri/Ali-Dorri.github.io) to [ali-dorri.github.io](https://ali-dorri.github.io/). GitHub Pages uses **GitHub Actions** as its source. Push to `master` to deploy updates, or run **Deploy portfolio** from the **Actions** tab.

Before publishing, review the project copy and confirm which studio images and captures can be shared publicly. The Persepolis media comes from the local VR capture. The two other project covers are from LinkedIn screenshots.
