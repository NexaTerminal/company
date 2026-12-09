// Tell Bing / IndexNow engines (Bing → ChatGPT search, Copilot; Yandex, Seznam…)
// which URLs changed. Run AFTER a deploy is live:
//   npm run indexnow                 → every URL in the live sitemap
//   npm run indexnow -- <url> <url>  → only these URLs
// The key file public/52b294604986346a88ac7e64d51be457.txt proves we own the site.
const HOST = 'company.nexa.mk';
const KEY = '52b294604986346a88ac7e64d51be457';

async function sitemapUrls() {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const urls = process.argv.slice(2).length ? process.argv.slice(2) : await sitemapUrls();
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} — ${urls.length} URLs`);
if (!res.ok && res.status !== 202) process.exit(1);
