import type { APIRoute } from 'astro';
import { company, founder } from '../lib/entity-registry';
import { allowSiteIndexing, localLinks, supportLinks, otherProperties, cohort1Path } from '../lib/site-links';
import content from '../content/company.json';

export const GET: APIRoute = ({ site }) => {
  const link = (path: string, label: string) => '[' + label + '](' + new URL(path, site).href + ')';
  const links = [...localLinks, ...supportLinks, ...otherProperties, { href: cohort1Path, label: 'Cohort 1 archive' }];
  const overview = [
    '# ' + company.name,
    '',
    '> ' + content.product.definition,
    '',
    'Core is in development. Local engineering checks do not establish clinical validation or hospital deployment.',
    'Continuous monitoring compares results over time. A shift in scores alone cannot establish a change in accuracy.',
    'Clinical AI certification is a future ambition. AesCode does not issue certifications.',
    '',
    '## Company and founder',
    '',
    '- ' + link('/', company.name) + ': Local evidence for clinical AI.',
    '- ' + link(founder.path, founder.name) + ': ' + founder.bio[0],
    '',
    '## Public pages',
    '',
    ...links.filter(({ href }) => href !== founder.path).map(({ href, label }) =>
      '- ' + link(href, label) + (href === '/labs' ? ': Education and events, separate from Core.' : '')),
    '',
  ];
  return new Response(allowSiteIndexing ? overview.join('\n') : '', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
};
