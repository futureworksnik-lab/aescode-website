import type { APIRoute } from 'astro';
import { allowSiteIndexing } from '../lib/site-links';

export const GET: APIRoute = ({ site }) => {
  // Let crawlers read the noindex tag on preview pages.
  const rules = ['User-agent: *', 'Allow: /'];
  if (allowSiteIndexing) rules.push('', `Sitemap: ${new URL('/sitemap-index.xml', site)}`);

  return new Response(rules.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
