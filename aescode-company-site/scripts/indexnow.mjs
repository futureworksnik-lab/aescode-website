import { setTimeout as wait } from 'node:timers/promises';
import { productionKey, site } from './indexnow-shared.mjs';

const args = process.argv.slice(2);
const paths = args.filter(arg => arg !== '--submit');
const urlList = [...new Set(paths.map(path => {
  const url = new URL(path, site);
  if (!/^\/(?!\/)/.test(path) || url.origin !== site || url.pathname !== path || url.href !== site + path) {
    throw new Error('Provide canonical site paths without query strings or fragments.');
  }
  return url.href;
}))];
if (!urlList.length || urlList.length > 10000) {
  throw new Error('Supply between 1 and 10,000 changed paths.');
}

async function submit() {
  const key = productionKey();
  if (!key) throw new Error('Submission requires VERCEL_ENV=production and INDEXNOW_KEY.');
  const keyLocation = new URL(key + '.txt', site).href;
  const check = await fetch(keyLocation, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (check.status !== 200 || (await check.text()).trim() !== key) {
    throw new Error('Published ownership file failed verification.');
  }
  const body = JSON.stringify({ host: new URL(site).hostname, key, keyLocation, urlList });
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body,
      redirect: 'error', signal: AbortSignal.timeout(20000),
    });
    if (response.status === 200 || response.status === 202) {
      console.log(response.status === 200 ? 'Received' : 'Verification pending', urlList.length);
      return;
    }
    if (response.status !== 429 || attempt === 2) throw new Error('IndexNow HTTP ' + response.status);
    const delay = Math.max(2 ** attempt, Number(response.headers.get('Retry-After')) || 0);
    if (delay > 60) throw new Error('Rate limited. Retry later.');
    await wait(delay * 1000);
  }
}

if (args.includes('--submit')) await submit();
else console.log('Dry run. No request sent.', urlList);
