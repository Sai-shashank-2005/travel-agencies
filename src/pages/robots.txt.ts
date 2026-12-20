import type { APIRoute } from 'astro';
import { aiCrawlerUserAgents, seoConfig } from '../data/seo';
import { normalizeOrigin } from '../utils/seo';

export const GET: APIRoute = ({ site }) => {
  const origin = normalizeOrigin(site);
  const lines: string[] = ['User-agent: *', 'Allow: /'];

  if (seoConfig.aiCrawlerPolicy === 'disallow') {
    lines.push('');
    for (const bot of aiCrawlerUserAgents) {
      lines.push(`User-agent: ${bot}`);
      lines.push('Disallow: /');
    }
  }

  lines.push('');
  lines.push(`Sitemap: ${origin}/sitemap-index.xml`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
