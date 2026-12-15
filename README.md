# Ali Dorri portfolio

A static Astro portfolio with a project catalog, experience timeline, and downloadable CV.

## Preview locally

```powershell
npm ci
npm run dev
```

Open the local address Astro prints. To check a production build, run `npm run build` and then `npm run preview`.

## Edit the content

Project copy, experience, and contact details are in `src/portfolio.ts`. The homepage introduction is in `src/pages/index.astro`. Project media lives in `public/media`, and the downloadable CV is `public/Ali-Dorri-CV.pdf`.

To add a video, add it to the project's `videos` list in `src/portfolio.ts`. Use `{ title, file, poster, captions }` for a local MP4, with optional poster and WebVTT caption filenames in `public/media`. Use `{ title, url }` for an externally hosted video.

## Publish on GitHub Pages

This project publishes from the `master` branch of [Ali-Dorri.github.io](https://github.com/Ali-Dorri/Ali-Dorri.github.io) to [ali-dorri.github.io](https://ali-dorri.github.io/). GitHub Pages uses **GitHub Actions** as its source. Push to `master` to deploy updates, or run **Deploy portfolio** from the **Actions** tab.

Persepolis media comes from Ali's original capture. Other game imagery comes from publisher listings on Google Play, DIW Game Studio's project page, or archived store screenshots. Project pages link to the corresponding listings.
