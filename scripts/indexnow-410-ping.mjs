// Usage: node scripts/indexnow-410-ping.mjs <list-of-410-urls.txt>
import fs from 'node:fs';

const KEY = '9a4e7b2c5d8f1a3e6b9c0d4f7a2e5b8c';
const HOST = 'sweeprdeepblock.com';
const urls = fs.readFileSync(process.argv[2], 'utf8')
  .split(/\r?\n/)
  .map((u) => u.trim())
  .filter((u) => u.startsWith(`https://${HOST}/`));

for (let i = 0; i < urls.length; i += 500) {
  const batch = urls.slice(i, i + 500);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: batch })
  });
  console.log(`Batch ${i / 500 + 1}: HTTP ${res.status} (${batch.length} URLs)`);
}
