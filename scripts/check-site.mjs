#!/usr/bin/env node
// check-site.mjs: honesty lint over the source and the static export, plus SEO checks on out/.
// `npm run build` runs it after `next build`, so a finding over the baseline fails the Cloudflare
// Pages build and the last good deployment stays live.
//
//   node scripts/check-site.mjs [repoRoot]                   check against the baseline
//   node scripts/check-site.mjs [repoRoot] --write-baseline  lower the baseline to today's counts
//   CHECK_SITE_STRICT=1 node scripts/check-site.mjs          ignore the baseline (show everything)
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, relative, sep } from 'node:path'

const ROOT = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? process.cwd()
const OUT = join(ROOT, 'out')
const SITE = 'https://pistonsim.com'
const FACTS = JSON.parse(readFileSync(join(ROOT, 'lib/accuracy.generated.json'), 'utf8'))
// Every subcommand of the released piston.exe and its options (scripts/cli-facts.mjs, once per release)
const CLI = JSON.parse(readFileSync(join(ROOT, 'lib/cli.generated.json'), 'utf8'))

// Ratchet: rules with findings when the gate landed keep a count here, and a count may only go down.
// A rule over its count fails the build; a rule under it fails too, until the baseline is lowered.
const BASELINE_FILE = join(ROOT, 'scripts/check-site.baseline.json')
const committed = existsSync(BASELINE_FILE) ? JSON.parse(readFileSync(BASELINE_FILE, 'utf8')) : null
const BASELINE = process.env.CHECK_SITE_STRICT || !committed ? {} : committed

// [id, pattern]. PLACEHOLDER, MACHINE_PATH and PROVENANCE are PISTON tools/doc_lint.py's patterns;
// its two name-specific MACHINE_PATH patterns stay in the private engine repo, because this one is public.
// The rest are claims the release package (README, limitations.md, EULA) contradicts.
const RULES = [
  ['PLACEHOLDER', /yourusername|YOUR_(?:USERNAME|PROJECT)|\[Your (?:Name|Email|License Here)\]|\[your email\]|License\s+TBD|\[Current Date\]|\bTBD\b/gi],
  ['MACHINE_PATH', /\b[A-Z]:[\\/]+Users[\\/]+(?!<|\$|%|Public\b)[\w.-]+[\\/]|\/home\/(?!<|\$)[a-z][\w.-]+\//gi],
  ['PROVENANCE', /★|J2723[^.\n]{0,30}certif|\b[0-5]\s*\/\s*5\b[^\n]{0,120}(?:certified|verified|factory)|\b\d{2,}\+?\s+(?:verified|documented|confirmed)\s+(?:dyno|engine|build|config|result)|\bTier\s*\d\s+(?:factory|data|dyno|reference|validat)|\bfactory[- ]certified\b|\bprofessionally\s+validated\b/gi],
  ['CERTIFIED', /\bcertified\b/gi],
  ['RATING', /aggregateRating|ratingValue|reviewCount/gi],
  ['OPEN_SOURCE', /\bopen[\s-]+source\b/gi],
  ['PLATFORM', /\bmac\s*OS\b|\bOS\s*X\b|\bLinux\b|\bWin\/Mac\b|\bcross[\s-]+platform\b/gi],
  ['BROWSER', /\b(?:runs?|running|simulat\w*|works?)\s+(?:in|from)\s+(?:your|the)\s+browser\b|\bbrowser[\s-]+based\b/gi],
  ['ACCURACY_TARGET', /(?:<|&lt;|\\u003c|less\s+than)\s*\d+(?:\.\d+)?\s*%/gi],
  ['R_SQUARED', /\bR(?:²|\^2|-squared)/g],
  ['MODEL', /\btwo[\s-]+zone\b|\bno\s+magic\s+numbers\b/gi],
  ['GRADE', /\b(?:professional|research)[\s-]+grade\b|\bsame\s+physics\b|\bsame\s+validation\s+methodology\b/gi],
  ['ROADMAP', /\bphase\s*[2-4]\+?(?!\d|\.\d)/gi],
  ['SHIPPED_AS_FUTURE', /\bGUI\b[^.]{0,40}\b(?:coming|planned)\b|(?:turbo\w*|supercharg\w*|forced\s+induction)[^.]{0,60}\b(?:coming|planned)\b/gi],
  ['DISCORD', /\bdiscord\b/gi],
  ['TEST_COUNT', /\b\d[\d,]*\s+(?:dyno\s+tests|data\s+points|assertions?|(?:passing\s+|unit\s+)?tests)\b/gi],
  ['ENTITY', /\bPiston\s+LLC\b/gi],
  ['TRADEMARK', /\bregistered\s+trademarks?\s+of\s+(?:Piston|PISTON|Fimil)\b/g],
  ['PRICING', /\bfree\s+(?:during|for)\s+(?:the\s+)?alpha\b|\bfree\s+forever\b|\bpersonal\s+use\s+only\b|\benthusiast[\s-]+accessible\b|\bwill\s+require\s+an?\s+[\w\s,-]{0,40}licen[cs]e\b/gi],
]
// Exact true sentences that contain a banned word. Each needs a reason; keep the list short.
const ALLOW = [
  'There are no macOS or Linux builds', // the platform limit, on /download/ and /help/
  'There is no Mac, Linux, ChromeOS, Android, iPhone or web version', // the platform line
  'there is no macOS, Linux, ChromeOS, Android, iPhone or web version', // the FAQ platform answer
  'Does PISTON run on Mac, Linux, a Chromebook, a phone or in a browser?', // the FAQ question it answers
  'Is PISTON open source?', // the question; its answer says no
  'nothing is certified', // the accuracy paragraph's disclaimer
  'Windows, Linux', // GT-POWER's and WAVE's platforms on /vs/, never PISTON's
  'No Mac, Linux, mobile or web version', // /download/'s description
  'no Mac, Linux or mobile app', // /faq/'s description
  'is-it-open-source', // the anchor of the FAQ question above
  'Motion Software states: typically within 5%', // a competitor's own published figure, sourced on /vs/
].map((s) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'), 'gi'))

const findings = []
const add = (rule, where, msg) => findings.push({ rule, where, msg })
const walk = (d) =>
  existsSync(d)
    ? readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]))
    : []
const rel = (f) => relative(ROOT, f).split(sep).join('/')

// ---- 0. the facts the pages read must be the shipped release's
const releaseTs = existsSync(join(ROOT, 'lib/release.ts')) ? readFileSync(join(ROOT, 'lib/release.ts'), 'utf8') : ''
// version comes from the release object; the figures from the accuracy object (release.contents
// also has an `engines` key)
const accuracyTs = releaseTs.slice(Math.max(0, releaseTs.indexOf('export const accuracy')))
const tsValue = (key) =>
  (key === 'version' ? releaseTs : accuracyTs).match(new RegExp(`\\b${key}:\\s*'?(-?[\\w.-]+)'?`))?.[1]
const mape = FACTS.fleet.find((r) => r.metric === 'MAPE' && /^all\b/.test(r.population)) ?? {}
const hp = FACTS.perEngine.map((e) => e.hpError)
const expected = {
  version: FACTS.version,
  generated: FACTS.generated,
  engines: FACTS.engines,
  powerMape: mape.power,
  torqueMape: mape.torque,
  measuredRefs: FACTS.perEngine.filter((e) => e.reference === 'measured').length,
  worstUnder: Math.min(...hp),
  worstOver: Math.max(...hp),
}
if (!releaseTs) add('FACTS', 'lib/release.ts', 'missing')
else
  for (const [key, want] of Object.entries(expected))
    if (String(tsValue(key)) !== String(want))
      add('FACTS', 'lib/release.ts', `${key} is ${tsValue(key)}, the shipped accuracy report (lib/accuracy.generated.json) says ${want}`)

// ---- 1. claims and facts lint, over the source and every text file a crawler can fetch
const decode = (s) =>
  s.replace(/\\u003c/gi, '<').replace(/\\u003e/gi, '>').replace(/\\u0026/gi, '&').replace(/\\"/g, '"')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&')
// Tags become their readable attribute values; script bodies (JSON-LD, the RSC payload) stay.
const machineText = (html) =>
  decode(html.replace(/<[^>]+>/g, (t) => ' ' + [...t.matchAll(/\b(?:content|alt|title|aria-label)="([^"]*)"/g)].map((m) => m[1]).join(' ') + ' '))
const visibleText = (html) =>
  decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')
// Whitespace runs become one space, so a claim split across lines ("Piston\n  LLC") still matches;
// map[i] is the index in the original text, for line numbers.
function collapse(text) {
  let flat = ''
  const map = []
  for (let i = 0; i < text.length; i++) {
    if (/\s/.test(text[i])) {
      if (flat.endsWith(' ')) continue
      flat += ' '
    } else flat += text[i]
    map.push(i)
  }
  return { flat, map }
}

// Fleet figures, the worst per-engine errors and their rounded forms (the accuracy paragraph says
// "16% under to 36% over") may appear anywhere; other per-engine errors only on an accuracy page,
// otherwise an invented "4.2% average error" passes because the 4A-GE happens to be +4.2%.
const pctSet = (rows) => new Set(rows.filter((v) => v != null).map((v) => String(Math.abs(v))))
const extremes = [Math.min(...hp), Math.max(...hp), ...[FACTS.perEngine.map((e) => e.tqError)].flatMap((t) => [Math.min(...t), Math.max(...t)])]
const fleetPct = pctSet([...FACTS.fleet.flatMap((r) => [r.power, r.torque]), ...extremes, ...extremes.map(Math.round)])
const tablePct = pctSet([...fleetPct, ...FACTS.perEngine.flatMap((e) => [e.hpError, e.tqError])])
const HYGIENE = new Set(['PLACEHOLDER', 'MACHINE_PATH']) // all that applies to README.md and CONTRIBUTING.md
function lint(text, where, isSource, hygieneOnly = false) {
  const { flat, map } = collapse(text)
  const spans = ALLOW.flatMap((re) => [...flat.matchAll(re)].map((m) => [m.index, m.index + m[0].length]))
  const allowed = (i) => spans.some(([a, b]) => i >= a && i < b)
  const at = (i) => (isSource ? `${where}:${text.slice(0, map[i] ?? i).split('\n').length}` : where)
  const snip = (i, n) => flat.slice(Math.max(0, i - 30), i + n + 30).trim()
  for (const [rule, re] of RULES.filter(([r]) => !hygieneOnly || HYGIENE.has(r)))
    for (const m of flat.matchAll(re)) if (!allowed(m.index)) add(rule, at(m.index), snip(m.index, m[0].length))
  if (hygieneOnly) return
  // FACTS: a percentage next to an accuracy word must be a figure from the shipped accuracy report
  const allowedPct = /accuracy|validation/.test(where) ? tablePct : fleetPct
  for (const m of flat.matchAll(/(\d{1,3}(?:\.\d+)?)\s*%/g)) {
    const near = flat.slice(Math.max(0, m.index - 60), m.index + 60)
    if (/\b(?:MAPE|RMSE|error|accura\w*|deviat\w*)\b/i.test(near) && !allowedPct.has(String(Number(m[1]))) && !allowed(m.index))
      add('FACTS', at(m.index), `${m[0]} is not in the shipped accuracy report: ${snip(m.index, m[0].length)}`)
  }
  if (isSource) cli(text, (i) => (isSource ? `${where}:${text.slice(0, i).split('\n').length}` : where))
}
// CLI: commands shown to users must exist in the shipped binary (source: string starts; HTML: <pre>/<code>)
function cli(text, at) {
  for (const m of text.matchAll(/(?:^\s*|['"`]\s*|\$\s+)(?:\.\/|bin[\\/]+)?piston(?:\.exe)?[ \t]+([a-z][a-z-]*)([^\n'"`]*)/gm)) {
    const [word, rest] = [m[1], m[2].trim().split(/\s+/)]
    const cmd = CLI[`${word} ${rest[0]}`] ? `${word} ${rest[0]}` : word
    if (!CLI[cmd]) { add('CLI', at(m.index), `'piston ${word}' is not a command of the released piston.exe`); continue }
    for (const flag of rest.filter((t) => /^--?[a-z]/i.test(t)).map((t) => t.split('=')[0]))
      if (!CLI[cmd].includes(flag) && !['-h', '--help', '--help-all'].includes(flag))
        add('CLI', at(m.index), `'piston ${cmd}' has no option ${flag}`)
  }
}

const SRC_DIRS = ['app', 'components', 'lib']
const srcFiles = SRC_DIRS.flatMap((d) => walk(join(ROOT, d))).filter((f) => /\.(tsx?|jsx?|json|md)$/.test(f))
for (const f of srcFiles) lint(readFileSync(f, 'utf8'), rel(f), true)
for (const f of ['README.md', 'CONTRIBUTING.md'].filter((f) => existsSync(join(ROOT, f))))
  lint(readFileSync(join(ROOT, f), 'utf8'), f, true, true)

const outFiles = walk(OUT).map((f) => relative(OUT, f).split(sep).join('/')).filter((f) => !f.startsWith('_next/'))
const read = (f) => (existsSync(join(OUT, f)) ? readFileSync(join(OUT, f), 'utf8') : '') // missing file = findings, not a crash
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1])
for (const f of outFiles.filter((f) => /\.(html|txt|xml|json|md|svg)$/.test(f) && !f.startsWith('downloads/'))) {
  lint(f.endsWith('.html') ? machineText(read(f)) : decode(read(f)), `out/${f}`, false)
  if (f.endsWith('.html'))
    cli(decode(all(read(f), /<(?:pre|code)\b[^>]*>([\s\S]*?)<\/(?:pre|code)>/g).join('\n').replace(/<[^>]+>/g, '')), () => `out/${f}`)
}

// ---- 2. per-page SEO checks on the static HTML
const meta = (html, key) => all(html, new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`, 'g'))
const pages = outFiles.filter((f) => f.endsWith('index.html') && !f.startsWith('404/'))
const routeOf = (f) => '/' + f.replace(/index\.html$/, '')
const titles = new Map(), descs = new Map(), indexable = new Set()
const VOID = /^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i
const today = new Date().toISOString().slice(0, 10)
const jsonNodes = (v) => (Array.isArray(v) ? v.flatMap(jsonNodes) : v && typeof v === 'object' ? [v, ...Object.values(v).flatMap(jsonNodes)] : [])

for (const f of pages) {
  const html = read(f), route = routeOf(f), url = SITE + route, w = `out/${f}`
  const canon = all(html, /<link rel="canonical" href="([^"]*)"/g)
  if (canon.length !== 1 || canon[0] !== url) add('CANONICAL', w, `canonical ${JSON.stringify(canon)}, expected ${url}`)
  const ogUrl = meta(html, 'og:url')
  if (ogUrl.length && ogUrl[0] !== url) add('OG_URL', w, `og:url ${ogUrl[0]}, expected ${url}`)

  const robots = meta(html, 'robots')
  if (robots.length !== 1) add('ROBOTS_META', w, `${robots.length} robots meta tags: ${JSON.stringify(robots)}`)
  if (!robots.some((r) => /noindex/i.test(r))) indexable.add(url)

  const title = all(html, /<title>([^<]*)<\/title>/g)
  if (title.length !== 1) add('TITLE', w, `${title.length} <title> tags`)
  else {
    const t = decode(title[0])
    if (/PISTON.*\|\s*PISTON\s*$/.test(t)) add('TITLE', w, `brand repeated: "${t}"`)
    if (titles.has(t)) add('TITLE', w, `duplicate of ${titles.get(t)}: "${t}"`)
    titles.set(t, w)
  }
  const desc = meta(html, 'description')
  if (desc.length !== 1 || !desc[0].trim()) add('DESCRIPTION', w, 'missing or repeated meta description')
  else {
    // search results cut a description at about 155 characters
    const n = decode(desc[0]).length
    if (n > 155) add('DESCRIPTION', w, `${n} characters, over 155`)
    if (descs.has(desc[0])) add('DESCRIPTION', w, `duplicate of ${descs.get(desc[0])}`)
    else descs.set(desc[0], w)
  }

  const og = meta(html, 'og:image')
  if (og.length !== 1 || !og[0].startsWith(SITE + '/')) add('OG_IMAGE', w, `og:image ${JSON.stringify(og)}`)
  else {
    const file = join(OUT, decodeURI(og[0].slice(SITE.length)))
    const b = existsSync(file) ? readFileSync(file) : null
    const png = b && b.length > 24 && b.readUInt32BE(0) === 0x89504e47
    if (!png) add('OG_IMAGE', w, `${og[0]} is not a PNG in out/`)
    else if (b.readUInt32BE(16) < 1200 || b.readUInt32BE(20) < 630) add('OG_IMAGE', w, `${og[0]} is ${b.readUInt32BE(16)}x${b.readUInt32BE(20)}, under 1200x630`)
  }

  const h1 = (html.match(/<h1[\s>]/g) ?? []).length
  if (h1 !== 1) add('H1', w, `${h1} <h1> elements`)
  // ...and readable without JavaScript: no server-rendered ancestor at opacity 0
  const body = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
  const open = []
  for (const m of body.slice(0, Math.max(0, body.search(/<h1[\s>]/))).matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g)) {
    const j = m[1] ? open.map((t) => t.name).lastIndexOf(m[2].toLowerCase()) : -1
    if (j >= 0) open.length = j // a stray close tag is ignored, not allowed to empty the stack
    else if (!m[1] && !m[4] && !VOID.test(m[2])) open.push({ name: m[2].toLowerCase(), attrs: m[3] })
  }
  if (open.some((t) => /opacity:\s*0(?![.\d])/.test(t.attrs))) add('H1_HIDDEN', w, 'the <h1> ships inside an opacity:0 wrapper')
  // The outline, footer included, never skips a level going down (h1 then h3)
  let prevLevel = 0
  for (const m of body.matchAll(/<h([1-6])[\s>]/g)) {
    const level = Number(m[1])
    if (level > prevLevel + 1) add('HEADING_ORDER', w, `${prevLevel ? `an h${prevLevel}` : 'the page start'} is followed by an h${level}`)
    prevLevel = level
  }

  // JSON-LD must be in the served HTML as one block holding one @graph, parse, and carry no answer
  // the page does not show
  const blocks = all(html, /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)
  if (blocks.length !== 1)
    add('JSONLD', w, blocks.length ? `${blocks.length} application/ld+json blocks, expected one` : 'no application/ld+json block in the static HTML')
  const text = visibleText(html).toLowerCase()
  for (const b of blocks) {
    let data
    try { data = JSON.parse(b) } catch { add('JSONLD', w, 'a JSON-LD block does not parse'); continue }
    if (!Array.isArray(data?.['@graph'])) add('JSONLD', w, 'the JSON-LD block holds no @graph')
    const nodes = jsonNodes(data)
    for (const q of nodes.filter((n) => n['@type'] === 'FAQPage').flatMap((n) => n.mainEntity ?? [])) {
      const ans = decode(String(q.acceptedAnswer?.text ?? '')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase()
      if (!text.includes(ans)) add('FAQ_PARITY', w, `answer to "${q.name}" is in the markup but not in the HTML`)
    }
    for (const n of nodes.filter((n) => typeof n.priceValidUntil === 'string' && n.priceValidUntil.slice(0, 10) < today))
      add('JSONLD', w, `priceValidUntil ${n.priceValidUntil} is in the past`)
  }
  // Content behind a toggle must still be in the HTML: every control in <main> names a panel that exists
  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? ''
  for (const tag of main.match(/<[^>]*aria-expanded="[^"]*"[^>]*>/g) ?? []) {
    const id = tag.match(/aria-controls="([^"]+)"/)?.[1]
    const label = visibleText(main.slice(main.indexOf(tag)).split(/<\/button>/)[0] + '>').trim().slice(0, 60)
    if (!id || !html.includes(`id="${id}"`)) add('HIDDEN_CONTENT', w, `"${label}" opens a panel that is not in the HTML`)
  }
}

// Internal links, from every HTML file in out/, must be served directly: no 404 and none of Pages'
// redirects (x.html and x/index.html to x and x/, the slash added or dropped to match the built
// file, and every source in _redirects)
const redirectSources = read('_redirects').split('\n').map((l) => l.replace(/#.*/, '').trim().split(/\s+/)[0]).filter(Boolean)
  .map((src) => new RegExp('^' + src.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/:\w+/g, '[^/]+') + '$'))
const built = (p) => existsSync(join(OUT, p))
for (const f of outFiles.filter((f) => f.endsWith('.html'))) {
  for (const href of new Set(all(read(f), /\bhref="([^"]+)"/g))) {
    if (!href.startsWith('/') && !href.startsWith(SITE + '/')) continue
    if (href.startsWith('//')) continue
    const path = decodeURI(href.replace(SITE, '').split(/[?#]/)[0])
    if (path.startsWith('/_next/')) continue
    const w = `out/${f}`
    if (redirectSources.some((re) => re.test(path))) add('LINK', w, `${href} is redirected by _redirects`)
    else if (path.endsWith('.html')) add('LINK', w, `${href} 308-redirects to ${path.replace(/(index)?\.html$/, '')}`)
    else if (/\.[a-z0-9]+$/i.test(path)) { if (!built(path)) add('LINK', w, `${href} has no built file (404)`) }
    else if (path.endsWith('/') ? built(path + 'index.html') : built(path + '.html')) continue
    else if (path.endsWith('/') ? built(path.slice(0, -1) + '.html') : built(path + '/index.html'))
      add('LINK', w, `${href} 308-redirects to ${path.endsWith('/') ? path.slice(0, -1) : path + '/'}`)
    else add('LINK', w, `${href} has no built file (404)`)
  }
}

// ---- 3. 404 page, sitemap, robots.txt
const nf = read('404.html')
const nfRobots = meta(nf, 'robots')
if (nfRobots.length !== 1 || !/noindex/.test(nfRobots[0])) add('NOT_FOUND', 'out/404.html', `robots meta ${JSON.stringify(nfRobots)}`)
if (/<link rel="canonical"/.test(nf)) add('NOT_FOUND', 'out/404.html', 'has a canonical tag')
if (/PISTON.*\|\s*PISTON\s*</.test(nf.match(/<title>[^<]*</)?.[0] ?? '')) add('NOT_FOUND', 'out/404.html', 'brand repeated in title')

const originOnly = (u) => (u === SITE ? SITE + '/' : u) // https://pistonsim.com is the homepage
const locs = new Set(all(read('sitemap.xml'), /<loc>([^<]+)<\/loc>/g).map(originOnly))
for (const u of locs) if (!indexable.has(u)) add('SITEMAP', 'out/sitemap.xml', `${u} is not a built, indexable page with that exact URL`)
for (const u of indexable) if (!locs.has(u)) add('SITEMAP', 'out/sitemap.xml', `${u} is missing`)
const sitemapSrc = ['app/sitemap.ts', 'app/sitemap.js'].map((f) => join(ROOT, f)).find(existsSync)
if (sitemapSrc && /lastModified:\s*new\s+Date\(\s*\)/.test(readFileSync(sitemapSrc, 'utf8')))
  add('SITEMAP', rel(sitemapSrc), 'lastModified: new Date() stamps every URL with the build time')

// robots.txt: one parse, then the agents that must never be shut out
const robotsTxt = read('robots.txt')
if (!/^Content-Signal:/im.test(robotsTxt)) add('ROBOTS_TXT', 'out/robots.txt', 'no Content-Signal line')
if (!robotsTxt.includes(`Sitemap: ${SITE}/sitemap.xml`)) add('ROBOTS_TXT', 'out/robots.txt', 'no Sitemap line')
const groups = []
let grp = null
for (const raw of robotsTxt.split('\n')) {
  const line = raw.replace(/#.*/, '').trim()
  const m = line.match(/^([\w-]+)\s*:\s*(.*)$/)
  if (!m) continue
  const [key, value] = [m[1].toLowerCase(), m[2].trim()]
  if (key === 'user-agent') {
    if (!grp || grp.rules.length) groups.push((grp = { agents: [], rules: [] }))
    grp.agents.push(value.toLowerCase())
  } else if (grp && (key === 'allow' || key === 'disallow')) grp.rules.push({ key, value })
}
const groupFor = (agent) =>
  groups.find((g) => g.agents.includes(agent.toLowerCase())) ?? groups.find((g) => g.agents.includes('*'))
for (const agent of ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Claude-SearchBot', 'Claude-User', 'Applebot']) {
  const g = groupFor(agent)
  if (g?.rules.some((r) => r.key === 'disallow' && r.value === '/') && !g.rules.some((r) => r.key === 'allow' && r.value === '/'))
    add('ROBOTS_TXT', 'out/robots.txt', `blocks ${agent}`)
}
// The RSC payloads are kept from crawlers by a Disallow, not a noindex header (a crawler that obeys
// the Disallow never sees the header)
const star = groupFor('*')
for (const p of ['/index.txt', '/*/index.txt'])
  if (!star?.rules.some((r) => r.key === 'disallow' && r.value === p)) add('ROBOTS_TXT', 'out/robots.txt', `no "Disallow: ${p}" for the RSC payloads`)

// ---- 4. _headers: noindex where it belongs (and only there), and a CSP that admits the beacon
const rules = []
const headersLines = read('_headers').split('\n')
for (const [i, line] of headersLines.entries()) {
  if (line.length > 2000) add('HEADERS', 'out/_headers', `line ${i + 1} is over 2,000 characters; Pages ignores it`)
  if (!line.trim() || line.trim().startsWith('#')) continue
  if (!/^\s/.test(line)) {
    const path = line.trim()
    const ignored = (path.match(/\*/g) ?? []).length > 1
    if (ignored) add('HEADERS', 'out/_headers', `${path} has more than one splat; Pages ignores the rule`)
    // an ignored rule still collects its header lines, but never matches a path
    rules.push({ re: ignored ? /$^/ : new RegExp('^' + path.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/:\w+/g, '[^/]+') + '$'), h: {} })
  } else if (rules.length) { const j = line.indexOf(':'); rules.at(-1).h[line.slice(0, j).trim().toLowerCase()] = line.slice(j + 1).trim() }
}
if (rules.length > 100) add('HEADERS', 'out/_headers', `${rules.length} rules; Pages reads only the first 100`)
const header = (path, name) => rules.filter((r) => r.re.test(path)).map((r) => r.h[name]).filter(Boolean).join(', ')
const noindexed = (p) => /noindex/i.test(header(p, 'x-robots-tag'))
for (const f of outFiles.filter((f) => f.startsWith('downloads/')))
  if (!noindexed('/' + f)) add('HEADERS', 'out/_headers', `/${f} is served without X-Robots-Tag: noindex`)
for (const u of indexable) if (noindexed(u.slice(SITE.length))) add('HEADERS', 'out/_headers', `${u} would be sent X-Robots-Tag: noindex`)

const csp = Object.fromEntries(header('/', 'content-security-policy').split(';').map((d) => d.trim().split(/\s+/)).filter((d) => d[0]).map(([k, ...v]) => [k, v]))
const allows = (dir, origin) => (csp[dir] ?? csp['default-src'] ?? []).some((s) => s === origin || s === 'https:' || (s.startsWith('https://*.') && origin.endsWith(s.slice(9))))
// Pages injects the Web Analytics beacon at the edge, so out/ never shows it: assert it explicitly.
if (!allows('script-src', 'https://static.cloudflareinsights.com')) add('CSP', 'out/_headers', 'script-src blocks the Web Analytics beacon')
if (!allows('connect-src', 'https://cloudflareinsights.com')) add('CSP', 'out/_headers', 'connect-src blocks beacon reports')
const DIRS = { script: 'script-src', iframe: 'frame-src', img: 'img-src', video: 'media-src', audio: 'media-src', source: 'media-src' }
for (const f of pages)
  for (const m of read(f).matchAll(/<(script|iframe|img|video|audio|source)\b[^>]*\ssrc="(https:\/\/[^/"]+)/g))
    if (!allows(DIRS[m[1]], m[2])) add('CSP', `out/${f}`, `${DIRS[m[1]]} blocks ${m[2]}`)

// ---- 5. the checksums shown on /download/ belong to the files served, when any are served
const sums = new Map(outFiles.filter((f) => f.startsWith('downloads/') && !f.endsWith('.sha256'))
  .map((f) => [createHash('sha256').update(readFileSync(join(OUT, f))).digest('hex'), f]))
for (const f of outFiles.filter((f) => f.endsWith('.sha256')))
  if (!sums.has(read(f).slice(0, 64))) add('DOWNLOADS', `out/${f}`, 'does not match the file next to it')
for (const h of new Set(visibleText(read('download/index.html')).match(/\b[a-f0-9]{64}\b/g) ?? []))
  if (sums.size && !sums.has(h)) add('DOWNLOADS', 'out/download/index.html', `shows SHA-256 ${h.slice(0, 12)}... of no served file`)

// ---- report
const byRule = {}
for (const f of findings) byRule[f.rule] = (byRule[f.rule] ?? 0) + 1
const over = Object.keys(byRule).filter((r) => byRule[r] > (BASELINE[r] ?? 0))
const under = Object.keys(BASELINE).filter((r) => (byRule[r] ?? 0) < BASELINE[r])
const grouped = new Map()
for (const f of findings) grouped.set(`[${f.rule}] ${f.msg}`, [...(grouped.get(`[${f.rule}] ${f.msg}`) ?? []), f.where])
for (const [k, w] of grouped) {
  const tag = over.includes(k.slice(1, k.indexOf(']'))) ? '' : 'baseline '
  console.log(`${tag}${w.length > 3 ? `${w.slice(0, 3).join(', ')} +${w.length - 3} more` : w.join(', ')}: ${k}`)
}
console.error(`check-site: ${findings.length} finding(s); ${JSON.stringify(byRule)}`)

if (process.argv.includes('--write-baseline')) {
  // the first baseline records whatever exists; after that a count may only go down
  const raised = committed ? Object.keys(byRule).filter((r) => byRule[r] > (committed[r] ?? 0)) : []
  if (raised.length) {
    console.error(`check-site: the baseline can only go down; over it: ${raised.map((r) => `${r} ${byRule[r]} > ${committed[r] ?? 0}`).join(', ')}`)
    process.exit(1)
  }
  const sorted = Object.fromEntries(Object.keys(byRule).sort().map((r) => [r, byRule[r]]))
  writeFileSync(BASELINE_FILE, JSON.stringify(sorted, null, 2) + '\n')
  console.error(`check-site: wrote ${rel(BASELINE_FILE)}`)
  process.exit(0)
}
if (over.length) console.error(`check-site: FAIL, over the baseline: ${over.map((r) => `${r} ${byRule[r]} > ${BASELINE[r] ?? 0}`).join(', ')}`)
if (under.length)
  console.error(`check-site: FAIL, fixed below the baseline: ${under.map((r) => `${r} ${byRule[r] ?? 0} < ${BASELINE[r]}`).join(', ')}; lower it with: node scripts/check-site.mjs --write-baseline`)
process.exit(over.length || under.length ? 1 : 0)
