import { defineConfig } from 'astro/config';

const githubSite = process.env.PAGES_URL;
const deployment = githubSite ? new URL(githubSite) : undefined;

export default defineConfig({
  site: deployment?.origin,
  base: deployment?.pathname ?? '/',
  trailingSlash: 'always',
});
