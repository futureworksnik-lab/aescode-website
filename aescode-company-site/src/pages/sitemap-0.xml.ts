import type { APIRoute } from 'astro';
import { allowSiteIndexing, cohort1Path, localLinks, otherProperties, supportLinks } from '../lib/site-links';

// Update only after substantive edits. Unknown dates stay out of the XML.
const reviewed: Record<string, string> = {
  '/': '2026-12-20',
  '/product': '2026-12-20',
  '/for-hospitals': '2026-12-20',
  '/ai-ethics/': '2026-12-20',
  '/faq/': '2026-12-20',
  '/nikhil-gour': '2026-12-20',
  '/labs': '2026-12-20',
};

export const GET: APIRoute = ({ site }) => {
  const paths = allowSiteIndexing ? ['/', ...[...localLinks, ...otherProperties, ...supportLinks].map(({ href }) => href), cohort1Path] : [];
  const urls = paths.map(path => {
    const date = reviewed[path];
    const lastmod = date ? `<lastmod>${date}</lastmod>` : '';
    return `<url><loc>${new URL(path, site)}</loc>${lastmod}</url>`;
  }).join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
