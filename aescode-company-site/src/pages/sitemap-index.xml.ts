import type { APIRoute } from 'astro';
import { allowSiteIndexing } from '../lib/site-links';

export const GET: APIRoute = ({ site }) => {
  const sitemap = allowSiteIndexing
    ? `<sitemap><loc>${new URL('/sitemap-0.xml', site)}</loc></sitemap>`
    : '';

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemap}</sitemapindex>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
