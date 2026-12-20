// Inspect the static release artifact without network access or a running server.
import { readFileSync, statSync } from 'node:fs';
import { parse } from 'ultrahtml';
import { querySelectorAll as all } from 'ultrahtml/selector';
import config from '../astro.config.mjs';
import release from '../../vercel.json' with { type: 'json' };

const base = new URL(config.site).origin;
const founder = '/nikhil-gour';
const paths = ['/', founder, '/product', '/for-hospitals', '/for-investors', '/contact',
  '/labs', '/hackathon', '/ai-ethics/', '/faq/', '/cohort1/'];
const read = file => readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8');
const pages = new Map([...paths, '/404'].map(path => [
  path, parse(read(path === '/404' ? '404.html' : path.replace(/\/$/, '') + '/index.html'))
]));
const errors = [];
function check(ok, message) {
  if (!ok) errors.push(message);
}
function meta(doc, name) {
  const attribute = name.startsWith('og:') ? 'property' : 'name';
  const matches = all(doc, 'meta[' + attribute + '="' + name + '"]');
  return matches.length === 1 ? matches[0].attributes.content : undefined;
}
const preview = meta(pages.get('/'), 'robots')?.includes('noindex') ?? false;
const titles = new Set();

function checkLink(value, path) {
  if (!value?.trim() || value === '#' || !URL.canParse(value, base + path)) {
    errors.push(path + ' invalid link ' + value);
    return;
  }
  const url = new URL(value, base + path);
  if (url.origin !== base) {
    check(['https:', 'mailto:', 'tel:', 'data:'].includes(url.protocol), path + ' unsupported link ' + value);
    return;
  }
  const target = pages.get(url.pathname);
  if (target && (url.pathname !== '/404' || value.startsWith('#'))) {
    if (url.hash) {
      const id = decodeURIComponent(url.hash.slice(1));
      check(all(target, '[id]').some(el => el.attributes.id === id), path + ' missing anchor ' + value);
    }
  } else {
    const asset = new URL('../dist' + url.pathname, import.meta.url);
    check(statSync(asset, { throwIfNoEntry: false })?.isFile(), path + ' missing asset or noncanonical route ' + value);
  }
}

for (const [path, doc] of pages) {
  const errorPage = path === '/404';
  const expected = base + path;
  const canonical = all(doc, 'link[rel="canonical"]');
  const title = all(doc, 'title')[0]?.children[0]?.value?.trim();
  check(title && !titles.has(title), path + ' missing or duplicate title');
  titles.add(title);
  check(all(doc, 'h1').length === 1 && all(doc, 'main').length === 1, path + ' expected one H1 and main');
  check((meta(doc, 'robots')?.includes('noindex') ?? false) === (preview || errorPage), path + ' robots mismatch');
  for (const field of ['description','og:title','og:description','og:image','og:image:alt','og:image:width','og:image:height','og:image:type',
    'twitter:card','twitter:title','twitter:description','twitter:image','twitter:image:alt']) {
    check(meta(doc, field)?.trim(), path + ' missing or duplicate ' + field);
  }
  checkLink(meta(doc, 'og:image'), path);
  for (const tag of ['a', 'link', 'img', 'script', 'source']) {
    for (const { attributes: a } of all(doc, tag)) {
      if ('href' in a || 'src' in a) checkLink(a.href ?? a.src, path);
      if (a.srcset) for (const item of a.srcset.split(',')) checkLink(item.trim().split(/\s+/)[0], path);
      if (tag === 'img') check('alt' in a && +a.width > 0 && +a.height > 0, path + ' incomplete image ' + a.src);
    }
  }
  const graphs = all(doc, 'script[type="application/ld+json"]').map(el => JSON.parse(el.children[0].value));
  if (errorPage) {
    check(!canonical.length && !graphs.length && !meta(doc,'og:url'), '404 must not declare a canonical entity');
    continue;
  }
  check(canonical.length === 1 && canonical[0].attributes.href === expected && meta(doc,'og:url') === expected, path + ' canonical mismatch');
  const graph = graphs[0]?.['@graph'] ?? [];
  check(graphs.length === 1 && graphs[0]['@context'] === 'https://schema.org', path + ' expected one schema graph');
  const node = type => graph.find(n => [n['@type']].flat().includes(type));
  const org = node('Organization'), person = node('Person'), site = node('WebSite');
  const page = node(path === founder ? 'ProfilePage' : 'WebPage');
  checkLink(org?.logo, path);
  checkLink(person?.image, path);
  const orgId = base + '/#organization', personId = base + founder + '#person';
  check(org?.['@id'] === orgId && org.founder?.['@id'] === personId, path + ' organization relationship');
  check(person?.['@id'] === personId && person.worksFor?.['@id'] === orgId, path + ' founder relationship');
  check(site?.['@id'] === base + '/#website' && site.publisher?.['@id'] === orgId, path + ' publisher relationship');
  check(page?.url === expected && page.isPartOf?.['@id'] === site?.['@id'], path + ' page relationship');
  if (path === founder || path === '/') check(page?.mainEntity?.['@id'] === (path === founder ? personId : orgId), path + ' mainEntity');
  for (const entity of graph) {
    if (entity.sameAs) check(Array.isArray(entity.sameAs) && entity.sameAs.length && entity.sameAs.every(url => URL.canParse(url) && new URL(url).protocol === 'https:'), path + ' invalid sameAs');
  }
}

const redirects = new Map(release.redirects.map(rule => [rule.source, rule.destination]));
for (const { source, destination, permanent } of release.redirects) {
  check(!pages.has(source) && !redirects.has(destination) && permanent, source + ' redirect conflict');
  checkLink(destination, source);
}
for (const path of paths.slice(1)) {
  const variant = path.endsWith('/') ? path.slice(0, -1) : path + '/';
  check(redirects.get(variant) === path, 'Missing canonical redirect for ' + variant);
}
for (const suffix of ['', '/']) {
  check(redirects.get('/meet-the-team' + suffix) === founder, 'Legacy founder URL');
  check(redirects.get('/about' + suffix) === '/', 'Legacy company URL');
}

const robots = read('robots.txt');
check(/^User-agent: \*\s+Allow: \/$/m.test(robots), 'Missing wildcard access');
check(preview ? !/Sitemap:/i.test(robots) : robots.includes('Sitemap: ' + base + '/sitemap.xml'), 'Incorrect sitemap directive');
const urls = preview ? [] : paths.map(path => base + path);
for (const file of ['sitemap.xml', 'sitemap-0.xml', 'sitemap-index.xml']) {
  const xml = read(file);
  const actual = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  const expected = !preview && file === 'sitemap-index.xml' ? [base + '/sitemap-0.xml'] : urls;
  check(actual.length === expected.length && expected.every(url => actual.includes(url)), file + ' URL mismatch');
  for (const [, date] of xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
    check(Date.parse(date) <= Date.now() && new Date(date).toISOString().slice(0,10) === date, file + ' invalid date ' + date);
  }
}
if (!preview) {
  const guide = read('llms.txt');
  check(guide.includes(base + founder) && guide.includes('AesCode'), 'Incomplete llms.txt');
  for (const [, url] of guide.matchAll(/\]\(([^)]+)\)/g)) checkLink(url, '/llms.txt');
}
if (errors.length) throw new Error(errors.join('\n'));
console.log((preview ? 'Preview' : 'Production') + ' SEO checks passed for ' + paths.length + ' pages and 404.');
