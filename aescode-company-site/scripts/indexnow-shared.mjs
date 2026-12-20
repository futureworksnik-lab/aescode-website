import { writeFile } from 'node:fs/promises';

export const site = 'https://www.aescode.nexus';

export function productionKey() {
  const { INDEXNOW_KEY, VERCEL_ENV } = process.env;
  if (VERCEL_ENV !== 'production' || !INDEXNOW_KEY) return;
  if (!/^[a-f0-9]{32}$/i.test(INDEXNOW_KEY)) {
    throw new Error('INDEXNOW_KEY must contain 32 hexadecimal characters.');
  }
  return INDEXNOW_KEY;
}

/** @param {{dir: URL}} build */
export async function writeIndexNowKey({ dir }) {
  const key = productionKey();
  if (key && process.env.AES_ALLOW_INDEXING === 'true') {
    await writeFile(new URL(key + '.txt', dir), key);
  }
}
