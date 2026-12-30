import fs from 'node:fs';
import assert from 'node:assert/strict';
const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
for(const url of urls){
 const path=new URL(url).pathname;
 assert(path.endsWith('/'),url);
 const html=fs.readFileSync('dist'+path+'index.html','utf8');
 assert.equal(html.match(/rel="canonical" href="([^"]+)/)?.[1],url);
 assert.equal(html.match(/property="og:url" content="([^"]+)/)?.[1],url);
 assert(!/<meta name="robots" content="noindex/.test(html),url);
 for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
}
assert(!urls.some(u=>/\/(cart|checkout)\//.test(u)));
console.log(`PASS: ${urls.length} sitemap pages exist, are indexable, have matching final canonical/social URLs and valid structured data.`);

const gallery = fs.readFileSync('dist/gallery/index.html','utf8');
for (const url of urls) {
 const path = new URL(url).pathname;
 if (path.startsWith('/gallery/brands/')) assert(gallery.includes('href="'+path+'"'), path);
 const html = fs.readFileSync('dist'+path+'index.html','utf8');
 for (const code of html.match(/V4K *[0-9][A-Z][0-9]/gi) ?? []) assert.equal(code,'V4K 4E2',path);
 if (['/','/contact/','/service-areas/','/services/car-wraps/'].includes(path)) assert(html.includes('V4K 4E2'),path);
}
console.log('PASS: gallery directory and Delta postal code');
