import type { APIRoute } from 'astro';
import { allowSiteIndexing, cohort1Path, localLinks, otherProperties, supportLinks } from '../lib/site-links';

export const GET: APIRoute = ({ site }) => {
  const paths = allowSiteIndexing ? ['/', ...[...localLinks, ...otherProperties, ...supportLinks].map(({ href }) => href), cohort1Path] : [];
  const urls = paths.map(path => `<url><loc>${new URL(path, site)}</loc></url>`).join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
