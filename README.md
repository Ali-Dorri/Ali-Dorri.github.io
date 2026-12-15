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

Create a public GitHub repository for the website and push this folder as its root. In **Settings → Pages**, choose **GitHub Actions** as the source, then run **Deploy portfolio** in the **Actions** tab. The same workflow deploys future changes pushed to `main`. GitHub Pages shows the public address after the first successful deployment.

Before publishing, review the project copy and confirm which studio images and captures can be shared publicly. The Persepolis media comes from the local VR capture. The two other project covers are from LinkedIn screenshots.
