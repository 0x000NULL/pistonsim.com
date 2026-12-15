// node --test scripts/check-site.test.mjs
// Proves the gate passes a clean site and fails each defect it claims to catch.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const SITE = 'https://pistonsim.com'
const png = Buffer.alloc(33)
png.writeUInt32BE(0x89504e47, 0)
png.writeUInt32BE(1200, 16)
png.writeUInt32BE(630, 20)
const zip = Buffer.from('release bytes')
const sha = createHash('sha256').update(zip).digest('hex')

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })
const page = (route, body, ld = graph({ '@type': 'WebPage', name: route })) =>
  `<!DOCTYPE html><html lang="en"><head><title>${route === '/' ? 'PISTON engine simulator' : `Page ${route} | PISTON`}</title>` +
  `<meta name="description" content="About ${route}"/><meta name="robots" content="index, follow"/>` +
  `<link rel="canonical" href="${SITE}${route}"/><meta property="og:url" content="${SITE}${route}"/>` +
  `<meta property="og:image" content="${SITE}/og-image.png"/>` +
  `<script type="application/ld+json">${JSON.stringify(ld)}</script></head>` +
  `<body><main id="main-content"><h1>Heading ${route}</h1>${body}<a href="/faq/">FAQ</a></main></body></html>`

const RELEASE_TS = `export const release = { version: '1.0', date: '2026-09-23' } as const
export const accuracy = { generated: '2026-09-23', engines: 1, powerMape: 9.8, torqueMape: 8.7, measuredRefs: 1, worstUnder: -13.2, worstOver: -13.2 } as const
`
const ROBOTS = `User-Agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\nDisallow: /index.txt\nDisallow: /*/index.txt\n\nSitemap: ${SITE}/sitemap.xml\n`
const HEADERS = `/*\n  Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com\n/downloads/*\n  X-Robots-Tag: noindex\n`

const CLEAN = {
  'lib/accuracy.generated.json': JSON.stringify({
    version: '1.0', generated: '2026-09-23', engines: 1,
    fleet: [{ metric: 'MAPE', population: 'all 1', power: 9.8, torque: 8.7 }],
    perEngine: [{ engine: 'GM LS3', reference: 'measured', hpError: -13.2, tqError: 1.7 }],
  }),
  'lib/cli.generated.json': JSON.stringify({
    simulate: ['-c', '--config', '-o', '--output', '--rpm-start', '--rpm-end'], version: [],
    parts: [], 'parts apply': ['-c', '--config', '--block'],
  }),
  'lib/release.ts': RELEASE_TS,
  'app/page.tsx': `export default () => <p>Peak-power MAPE is {9.8}% against published ratings.</p>`,
  'out/index.html': page('/', '<p>Fleet peak-power MAPE: 9.8%. There are no macOS or Linux builds.</p><code>piston simulate -c x.json</code>'),
  'out/faq/index.html': page('/faq/', '<details><summary>Is it free?</summary><p>Yes, for personal use.</p></details>', graph({
    '@type': 'FAQPage',
    mainEntity: [{ '@type': 'Question', name: 'Is it free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, for personal use.' } }],
  })),
  'out/download/index.html': page('/download/', `<p>SHA-256 ${sha}</p>`),
  'out/index.txt': 'rsc', 'out/faq/index.txt': 'rsc', 'out/download/index.txt': 'rsc',
  'out/downloads/1.0/p.zip': zip, 'out/downloads/1.0/p.zip.sha256': `${sha} *p.zip\n`,
  'out/og-image.png': png,
  'out/404.html': '<html><head><title>Page not found | PISTON</title><meta name="robots" content="noindex"/></head></html>',
  'out/robots.txt': ROBOTS,
  'out/sitemap.xml': ['/', '/faq/', '/download/'].map((r) => `<url><loc>${SITE}${r}</loc></url>`).join(''),
  'out/_headers': HEADERS,
}

function run(changes = {}, { strict = true, baseline, args = [] } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'check-site-'))
  for (const [f, body] of Object.entries({ ...CLEAN, ...changes })) {
    if (body === null) continue
    mkdirSync(dirname(join(root, f)), { recursive: true })
    writeFileSync(join(root, f), body)
  }
  for (const d of ['app', 'components', 'lib', 'scripts']) mkdirSync(join(root, d), { recursive: true })
  if (baseline) writeFileSync(join(root, 'scripts/check-site.baseline.json'), JSON.stringify(baseline))
  const env = { ...process.env }
  if (strict) env.CHECK_SITE_STRICT = '1' // prove every rule can fail, whatever the baseline holds
  else delete env.CHECK_SITE_STRICT
  const r = spawnSync(process.execPath, [join(HERE, 'check-site.mjs'), root, ...args], { encoding: 'utf8', env })
  return { code: r.status, out: r.stdout + r.stderr, root }
}

test('a clean site passes', () => {
  const r = run()
  assert.equal(r.code, 0, r.out)
})

test("a competitor's published figure passes only when attributed to it", () => {
  const said = (text) => ({ 'out/index.html': page('/', `<p>Published accuracy: ${text} of dyno results</p>`) })
  const ok = run(said('Motion Software states: typically within 5%'))
  assert.equal(ok.code, 0, ok.out)
  const bad = run(said('typically within 5%'))
  assert.equal(bad.code, 1, bad.out)
  assert.match(bad.out, /\[FACTS\]/)
})

test('a parts apply option added through a helper is a real option', () => {
  const r = run({ 'app/docs/page.tsx': `const c = 'bin\\\\piston.exe parts apply -c a.json --block 3'` })
  assert.equal(r.code, 0, r.out)
})

test('links Pages serves directly, a 155-character description and a full outline pass', () => {
  const r = run({
    'out/report.html': '<html></html>',
    'out/faq/index.html': page('/faq/', '<a href="/report">Report</a><a href="/download/#sha">Sums</a><h2>A</h2><h3>B</h3><h2>C</h2>')
      .replace('content="About /faq/"', `content="${'a'.repeat(151)} &amp; b"`),
    'out/_redirects': '/help/ /faq/ 301\n',
  })
  assert.equal(r.code, 0, r.out)
})

const BAD = {
  PLACEHOLDER: { 'README.md': 'Clone https://github.com/YOUR_USERNAME/site and see [your email].' },
  MACHINE_PATH: { 'README.md': 'The engine lives in /home/alice/PISTON/.' },
  PROVENANCE: { 'app/page.tsx': '<p>★★★★★ from our users</p>' },
  OPEN_SOURCE: { 'app/page.tsx': `<p>Free and\n  open source.</p>` },
  CERTIFIED: { 'out/index.html': page('/', '<p>Validated against certified dyno data.</p>') },
  RATING: { 'out/index.html': page('/', '', graph({ '@type': 'SoftwareApplication', aggregateRating: { ratingValue: '4.8' } })) },
  PLATFORM: { 'app/page.tsx': `<p>Runs on Windows, macOS and Linux.</p>` },
  'PLATFORM cross-platform': { 'app/page.tsx': `<p>Cross-platform native performance.</p>` },
  BROWSER: { 'app/page.tsx': '<p>The simulation runs in your browser.</p>' },
  ACCURACY_TARGET: { 'app/page.tsx': '<span>&lt;7% Error Rate</span>' },
  R_SQUARED: { 'out/index.html': page('/', '<p>R² 0.987</p>') },
  MODEL: { 'app/page.tsx': '<li>Two-zone combustion model</li>' },
  GRADE: { 'app/page.tsx': '<p>Professional-grade accuracy.</p>' },
  ROADMAP: { 'app/page.tsx': `<p>Turbo modelling arrives in Phase 3.</p>` },
  SHIPPED_AS_FUTURE: { 'app/page.tsx': '<p>A GUI is coming soon.</p>' },
  DISCORD: { 'app/page.tsx': '<a href="https://discord.gg/abc">Join our Discord</a>' },
  TEST_COUNT: { 'out/index.html': page('/', '<p>19,071 assertions in 222 tests</p>') },
  ENTITY: { 'app/terms/page.tsx': 'the software provided by Piston\n            LLC (the Company)' },
  TRADEMARK: { 'app/page.tsx': '<p>PISTON is a registered trademark of Piston.</p>' },
  PRICING: { 'app/page.tsx': '<p>PISTON is free during the alpha.</p>' },
  FACTS: { 'out/index.html': page('/', '<p>Average error: 4.2%</p>') },
  'FACTS version': { 'lib/release.ts': RELEASE_TS.replace("version: '1.0'", "version: '2.0'") },
  'FACTS release.ts figure': { 'lib/release.ts': RELEASE_TS.replace('powerMape: 9.8', 'powerMape: 8.7') },
  CLI: { 'out/index.html': page('/', '<pre>$ piston load --engine ls3</pre>') },
  'CLI option': { 'app/docs/page.tsx': `const cmd = 'piston simulate --rpm-range 1000:7000 --step 250'` },
  'CLI bin path': { 'app/docs/page.tsx': `const cmd = 'bin\\\\piston.exe simulate --rpm-range 1000:7000'` },
  CANONICAL: { 'out/faq/index.html': page('/faq/', '').replace(`canonical" href="${SITE}/faq/"`, `canonical" href="${SITE}/"`) },
  OG_URL: { 'out/faq/index.html': page('/faq/', '').replace(`og:url" content="${SITE}/faq/"`, `og:url" content="${SITE}/"`) },
  ROBOTS_META: { 'out/faq/index.html': page('/faq/', '').replace('<meta name="robots" content="index, follow"/>', '<meta name="robots" content="index, follow"/><meta name="robots" content="index"/>') },
  TITLE: { 'out/faq/index.html': page('/faq/', '').replace('Page /faq/ | PISTON', 'PISTON FAQ | PISTON') },
  DESCRIPTION: { 'out/faq/index.html': page('/faq/', '').replace('content="About /faq/"', 'content="About /"') },
  OG_IMAGE: { 'out/og-image.png': 'not a png' },
  H1: { 'out/faq/index.html': page('/faq/', '<h1>A second H1</h1>') },
  H1_HIDDEN: { 'out/faq/index.html': page('/faq/', '').replace('<h1>', '<div style="opacity:0;transform:translateY(20px)"><h1>').replace('</h1>', '</h1></div>') },
  JSONLD: { 'out/faq/index.html': page('/faq/', '').replace(/<script type="application\/ld\+json">.*?<\/script>/, '') },
  'JSONLD two blocks': { 'out/faq/index.html': page('/faq/', `<script type="application/ld+json">${JSON.stringify(graph())}</script>`) },
  'JSONLD no graph': { 'out/faq/index.html': page('/faq/', '', { '@context': 'https://schema.org', '@type': 'WebPage' }) },
  'JSONLD stale offer': { 'out/index.html': page('/', '', graph({ '@type': 'SoftwareApplication', offers: { '@type': 'Offer', price: '0', priceValidUntil: '2020-01-01' } })) },
  FAQ_PARITY: { 'out/faq/index.html': CLEAN['out/faq/index.html'].replace('<p>Yes, for personal use.</p>', '') },
  HIDDEN_CONTENT: { 'out/faq/index.html': page('/faq/', '<button aria-expanded="false">Is it free?</button>') },
  LINK: { 'out/faq/index.html': page('/faq/', '<a href="/docs">Docs</a>') },
  'LINK no slash': { 'out/faq/index.html': page('/faq/', '<a href="/download">Download</a>') },
  'LINK .html': { 'out/faq/index.html': page('/faq/', '<a href="/report.html">Report</a>'), 'out/report.html': '<html></html>' },
  'LINK index.html': { 'out/faq/index.html': page('/faq/', '<a href="/download/index.html">Download</a>') },
  'LINK slash on a file page': { 'out/faq/index.html': page('/faq/', '<a href="/report/">Report</a>'), 'out/report.html': '<html></html>' },
  'LINK _redirects': { 'out/_redirects': '# moved\n/download/ /faq/ 301\n', 'out/faq/index.html': page('/faq/', '<a href="/download/">Download</a>') },
  'LINK from a non-page file': { 'out/report.html': '<a href="/faq">FAQ</a>' },
  'DESCRIPTION too long': { 'out/faq/index.html': page('/faq/', '').replace('content="About /faq/"', `content="${'a'.repeat(156)}"`) },
  HEADING_ORDER: { 'out/faq/index.html': page('/faq/', '<h3>Skipped a level</h3>') },
  'HEADING_ORDER footer': { 'out/faq/index.html': page('/faq/', '').replace('</main>', '</main><footer><h3>Product</h3></footer>') },
  SITEMAP: { 'out/sitemap.xml': `<url><loc>${SITE}/</loc></url>` },
  'SITEMAP build time': { 'app/sitemap.ts': `export default () => [{ url: '${SITE}/', lastModified: new Date() }]` },
  ROBOTS_TXT: { 'out/robots.txt': `User-Agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n` },
  'ROBOTS_TXT blocks Googlebot': { 'out/robots.txt': `User-Agent: Googlebot\nDisallow: /\n\n${ROBOTS}` },
  'ROBOTS_TXT payloads': { 'out/robots.txt': ROBOTS.replace('Disallow: /index.txt\nDisallow: /*/index.txt\n', '') },
  HEADERS: { 'out/_headers': HEADERS.replace('/downloads/*\n  X-Robots-Tag: noindex\n', '') },
  'HEADERS site-wide noindex': { 'out/_headers': HEADERS + '/*\n  X-Robots-Tag: noindex\n' },
  'HEADERS two splats': { 'out/_headers': HEADERS + '/*/docs/*\n  X-Test: 1\n' },
  'HEADERS too many rules': { 'out/_headers': HEADERS + Array.from({ length: 100 }, (_, i) => `/p${i}\n  X-Test: 1\n`).join('') },
  'HEADERS long line': { 'out/_headers': HEADERS + `/long\n  X-Test: ${'a'.repeat(2001)}\n` },
  CSP: { 'out/_headers': HEADERS.replace(' https://static.cloudflareinsights.com', '') },
  DOWNLOADS: { 'out/download/index.html': page('/download/', `<p>SHA-256 ${'0'.repeat(64)}</p>`) },
  NOT_FOUND: { 'out/404.html': '<html><head><title>404 | PISTON | PISTON</title><meta name="robots" content="noindex"/><meta name="robots" content="index, follow"/></head></html>' },
}
for (const [rule, changes] of Object.entries(BAD))
  test(`${rule} fails the build`, () => {
    const r = run(changes)
    assert.equal(r.code, 1, r.out)
    assert.match(r.out, new RegExp(`\\[${rule.split(' ')[0]}\\]`))
  })

// The ratchet: counts at or under the baseline pass, more fails, and fixes must lower the baseline
const twoClaims = { 'app/page.tsx': '<p>Open source.</p>', 'app/about/page.tsx': '<p>Open source too.</p>' }
test('a rule at its baseline passes', () => {
  const r = run(twoClaims, { strict: false, baseline: { OPEN_SOURCE: 2 } })
  assert.equal(r.code, 0, r.out)
})
test('a rule over its baseline fails', () => {
  const r = run(twoClaims, { strict: false, baseline: { OPEN_SOURCE: 1 } })
  assert.equal(r.code, 1, r.out)
  assert.match(r.out, /over the baseline: OPEN_SOURCE 2 > 1/)
})
test('a rule fixed below its baseline fails until the baseline is lowered', () => {
  const r = run({ 'app/page.tsx': '<p>Open source.</p>' }, { strict: false, baseline: { OPEN_SOURCE: 2 } })
  assert.equal(r.code, 1, r.out)
  assert.match(r.out, /below the baseline: OPEN_SOURCE 1 < 2/)
})
test('--write-baseline lowers the baseline but never raises it', () => {
  const lower = run({ 'app/page.tsx': '<p>Open source.</p>' }, { strict: false, baseline: { OPEN_SOURCE: 2 }, args: ['--write-baseline'] })
  assert.equal(lower.code, 0, lower.out)
  assert.deepEqual(JSON.parse(readFileSync(join(lower.root, 'scripts/check-site.baseline.json'), 'utf8')), { OPEN_SOURCE: 1 })
  const raise = run(twoClaims, { strict: true, baseline: { OPEN_SOURCE: 1 }, args: ['--write-baseline'] })
  assert.equal(raise.code, 1, raise.out)
  assert.match(raise.out, /can only go down/)
})
