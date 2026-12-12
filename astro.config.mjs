import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const rawSiteUrl = process.env.SITE_URL?.trim();

export default defineConfig({
  site: rawSiteUrl || 'https://mdholidays.example',
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
