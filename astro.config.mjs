import { defineConfig } from 'astro/config';

// Vercel provides the production domain; canonical and social URLs need it to be absolute.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: domain ? `https://${domain}` : 'http://localhost:4321',
});
