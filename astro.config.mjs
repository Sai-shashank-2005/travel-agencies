import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const rawSiteUrl = process.env.SITE_URL?.trim();

export default defineConfig({
  site: rawSiteUrl || 'https://mdholidays.example',
  output: 'static',
  redirects: {
    '/tariff': '/pricing',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
