import type { APIRoute } from 'astro';
import { siteConfig, seoDefaults } from '../data/site';

export const GET: APIRoute = () => {
  const manifest = {
    name: `${siteConfig.brandName} — ${siteConfig.brandDescription}`,
    short_name: siteConfig.brandName,
    description: seoDefaults.defaultDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#fdfbfc',
    theme_color: siteConfig.primaryPinkHex,
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
    },
  });
};
