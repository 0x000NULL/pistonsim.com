// Tell IndexNow engines (Bing, Yandex, Seznam, Naver, Yep, ...) that pages changed.
// Run by hand after a production deploy, never in the Pages build (which also runs for previews).
// It reaches neither Google (use the sitemap and URL Inspection) nor Brave.
//
//   node scripts/indexnow.mjs            -> every URL in the live sitemap
//   node scripts/indexnow.mjs /faq/      -> only these paths
const HOST = 'pistonsim.com'
const KEY = '4e8e83a798174b3c9c6e4cb43689b30f' // also the name and content of public/<KEY>.txt
const paths = process.argv.slice(2)
const urlList = paths.length
  ? paths.map((p) => new URL(p, `https://${HOST}`).href)
  : [...(await (await fetch(`https://${HOST}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)</g)].map(
      (m) => m[1]
    )
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
})
console.log(`IndexNow ${res.status} for ${urlList.length} URL(s)`) // 200 or 202 = accepted
if (!res.ok) process.exit(1)
