/**
 * @jest-environment node
 */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import sitemap from '@/app/sitemap'
import StructuredData from '@/components/StructuredData'
import { faqData } from '@/lib/faq'
import {
  PUBLISHER,
  accuracy,
  accuracyCsvUrl,
  definition,
  downloadUrl,
  freeAnswer,
  platformLine,
  release,
  sizeMB,
} from '@/lib/release'
import { breadcrumbs } from '@/lib/structuredData'

type Node = Record<string, unknown>

const SITE = 'https://pistonsim.com'
const ROOT = process.cwd()
// next.config.ts sets trailingSlash; next/link reads it from here, so links render as exported
process.env.__NEXT_TRAILING_SLASH = 'true'
const paths = sitemap().map((entry) => entry.url.slice(SITE.length) || '/')

/** A page as the static export renders it: inside every layout on its route, except the root one */
async function renderPage(path: string): Promise<string> {
  const segments = path.split('/').filter(Boolean)
  const { default: Page } = await import(`@/app/${segments.map((s) => `${s}/`).join('')}page`)
  let tree = <Page />
  for (let i = segments.length; i > 0; i--) {
    const dir = segments.slice(0, i).join('/')
    if (!existsSync(join(ROOT, 'app', dir, 'layout.tsx'))) continue
    const { default: Layout } = await import(`@/app/${dir}/layout`)
    tree = <Layout>{tree}</Layout>
  }
  return renderToStaticMarkup(tree)
}

const jsonLdBlocks = (html: string): string[] =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1])

/** Every object in the graph, depth first */
const objects = (x: unknown): Node[] =>
  Array.isArray(x)
    ? x.flatMap(objects)
    : x && typeof x === 'object'
      ? [x as Node, ...Object.values(x).flatMap(objects)]
      : []

/** React's text escaping, to find a string in rendered markup */
const escapeHtml = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')

const html: Record<string, string> = {}
const graphs: Record<string, Node[]> = {}

beforeAll(async () => {
  for (const path of paths) {
    html[path] = await renderPage(path)
    const blocks = jsonLdBlocks(html[path])
    graphs[path] = blocks.length === 1 ? (JSON.parse(blocks[0])['@graph'] ?? []) : []
  }
})

const node = (path: string, type: string): Node => {
  const found = graphs[path].filter((n) => n['@type'] === type)
  expect(found).toHaveLength(1)
  return found[0]
}

describe('JSON-LD on every page in the sitemap', () => {
  it('covers the sitemap', () => {
    expect(paths.length).toBeGreaterThan(10)
    expect(paths).toContain('/')
    expect(paths).toContain('/faq/')
  })

  it.each(paths)('%s: has exactly one script, holding one @graph', (path) => {
    const blocks = jsonLdBlocks(html[path])
    expect(blocks).toHaveLength(1)
    const data = JSON.parse(blocks[0])
    expect(Object.keys(data).sort()).toEqual(['@context', '@graph'])
    expect(data['@context']).toBe('https://schema.org')
  })

  it.each(paths)('%s: every @id reference resolves within the graph', (path) => {
    const all = objects(graphs[path])
    const defined = all.filter((o) => o['@id'] && Object.keys(o).length > 1).map((o) => o['@id'])
    const referenced = all.filter((o) => o['@id'] && Object.keys(o).length === 1)
    expect(new Set(defined).size).toBe(defined.length)
    expect(referenced.length).toBeGreaterThan(0)
    for (const r of referenced) expect(defined).toContain(r['@id'])
  })

  it.each(paths)('%s: has no rating, review or retired claim', (path) => {
    const all = objects(graphs[path])
    const keys = all.flatMap((o) => Object.keys(o))
    const types = all.map((o) => String(o['@type'] ?? ''))
    // aggregateRating, ratingValue, review, reviewCount... (not operatingSystem)
    expect(keys.filter((k) => /Rating|^rating|^review/.test(k))).toEqual([])
    expect(types.filter((t) => /Rating|Review|Product|SearchAction/.test(t))).toEqual([])
    expect(keys).not.toContain('potentialAction')
    expect(keys).not.toContain('priceValidUntil')
    expect(keys).not.toContain('foundingDate')
    // the FAQ answers are the page's own text, linted by the build gate; "nothing is certified"
    // is the accuracy paragraph's disclaimer (the /docs/accuracy/ Dataset description), which the
    // gate allows as well
    const claims = graphs[path].map((n) =>
      n['@type'] === 'FAQPage' ? { ...n, mainEntity: [] } : n
    )
    expect(JSON.stringify(claims)).not.toMatch(
      /fimil\.dev|\bmac(os)?\b|\blinux\b|(?<!nothing is )\bcertified\b|<\s*\d+%/i
    )
  })

  it.each(paths)('%s: has one page node, part of the site and about the software', (path) => {
    const url = `${SITE}${path}`
    const pages = graphs[path].filter((n) => String(n['@id']).endsWith('#webpage'))
    expect(pages).toHaveLength(1)
    const type = path === '/faq/' ? 'FAQPage' : path === '/about/' ? 'AboutPage' : 'WebPage'
    expect(pages[0]).toMatchObject({
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#software` },
    })
  })

  it.each(paths)('%s: shows the breadcrumb trail its BreadcrumbList describes', (path) => {
    const lists = graphs[path].filter((n) => n['@type'] === 'BreadcrumbList')
    const nav = html[path].match(/<nav aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0]
    if (path === '/') {
      expect(lists).toEqual([])
      expect(nav).toBeUndefined()
      return
    }
    expect(lists).toHaveLength(1)
    expect(nav).toBeDefined()
    const shown = [...(nav ?? '').matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => ({
      name: m[1].replace(/<[^>]+>/g, ''),
      href: m[1].match(/href="([^"]*)"/)?.[1],
    }))
    const items = lists[0].itemListElement as Node[]
    expect(shown.map((s) => s.name)).toEqual(items.map((i) => escapeHtml(String(i.name))))
    shown.forEach((s, i) => {
      expect(items[i].position).toBe(i + 1)
      expect(items[i].item).toBe(`${SITE}${s.href ?? path}`)
    })
    expect(lists[0]['@id']).toBe(`${SITE}${path}#breadcrumb`)
  })

  it.each(paths)('%s: links only to built pages and to files that exist', (path) => {
    const urls = objects(graphs[path]).flatMap((o) =>
      Object.entries(o)
        .filter(([k, v]) => k !== '@id' && typeof v === 'string' && v.startsWith(`${SITE}/`))
        .map(([, v]) => String(v).slice(SITE.length).split('#')[0])
    )
    for (const u of urls) {
      if (/\.[a-z0-9]+$/i.test(u)) expect(existsSync(join(ROOT, 'public', u))).toBe(true)
      else expect(paths).toContain(u)
    }
  })

  it('is not rendered by the root layout, which would add a second script to every page', () => {
    expect(readFileSync(join(ROOT, 'app/layout.tsx'), 'utf8')).not.toMatch(
      /StructuredData|ld\+json/
    )
  })
})

describe('the shared nodes', () => {
  it('describe the software with the figures in lib/release.ts', () => {
    const software = node('/', 'SoftwareApplication')
    expect(software).toMatchObject({
      '@id': `${SITE}/#software`,
      name: 'PISTON engine simulator',
      description: definition,
      operatingSystem: 'Windows (64-bit)',
      softwareVersion: release.version,
      datePublished: release.date,
      downloadUrl: `${SITE}${downloadUrl(release.installer)}`,
      fileSize: `${sizeMB(release.installer)}MB`,
      releaseNotes: `${SITE}/changelog/${release.version.replace(/\./g, '-')}/#v${release.version}`,
      isAccessibleForFree: true,
      offers: { price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE}/#organization` },
      author: { '@id': `${SITE}/#maker` },
    })
    expect(Object.keys(software.offers as Node)).not.toContain('priceValidUntil')
  })

  it('point the release notes at an anchor that exists on the page they name', () => {
    const [page, anchor] = String(node('/', 'SoftwareApplication').releaseNotes)
      .slice(SITE.length)
      .split('#')
    expect(html[page]).toContain(`id="${anchor}"`)
    expect(html['/changelog/']).toContain(`id="${anchor}"`)
  })

  it('name the publisher, with its logo and only its GitHub profile', () => {
    expect(node('/', 'Organization')).toEqual({
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: PUBLISHER,
      url: `${SITE}/`,
      logo: { '@type': 'ImageObject', url: `${SITE}/logo.png`, width: 512, height: 512 },
      sameAs: ['https://github.com/pistonsim'],
    })
    const png = readFileSync(join(ROOT, 'public/logo.png'))
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([512, 512])
  })

  it('name the maker', () => {
    expect(node('/', 'Person')).toEqual({
      '@type': 'Person',
      '@id': `${SITE}/#maker`,
      name: 'Ethan Aldrich',
      url: 'https://ethanaldrich.org',
      sameAs: ['https://github.com/0x000NULL'],
    })
  })

  it('give the site its alternate names and no search action', () => {
    expect(node('/', 'WebSite')).toMatchObject({
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'PISTON',
      alternateName: ['PISTON engine simulator', 'PistonSim'],
      publisher: { '@id': `${SITE}/#organization` },
    })
  })

  it('are the same on every page', () => {
    const shared = (path: string): Node[] =>
      graphs[path].filter((n) => !/#(webpage|breadcrumb)$/.test(String(n['@id'])))
    for (const path of paths) expect(shared(path)).toEqual(shared('/'))
  })
})

describe('/about/', () => {
  it('is an AboutPage that mentions the maker and the publisher', () => {
    expect(node('/about/', 'AboutPage').mentions).toEqual([
      { '@id': `${SITE}/#maker` },
      { '@id': `${SITE}/#organization` },
    ])
  })

  it('shows the facts list with the fixed texts and the release figures', () => {
    const facts = html['/about/'].match(/<div id="facts"[\s\S]*?<\/dl>/)?.[0] ?? ''
    for (const text of [
      `v${release.version}, released ${release.date}`,
      platformLine,
      freeAnswer,
      `${release.contents.engines} engine configurations`,
      `${accuracy.powerMape}% average peak-power error`,
    ])
      expect(facts).toContain(escapeHtml(text))
  })
})

describe('/docs/accuracy/', () => {
  it('is under Docs in its trail, and its page node holds the Dataset and its CSV', () => {
    expect(breadcrumbs('/docs/accuracy/').map((c) => c.label)).toEqual(['Home', 'Docs', 'Accuracy'])
    expect(node('/docs/accuracy/', 'WebPage').mainEntity).toMatchObject({
      '@type': 'Dataset',
      '@id': `${SITE}/docs/accuracy/#dataset`,
      creator: { '@id': `${SITE}/#organization` },
      distribution: { contentUrl: `${SITE}${accuracyCsvUrl}` },
    })
  })
})

describe('FAQ parity', () => {
  it('shows every question and answer of the FAQPage markup on /faq/', () => {
    const questions = node('/faq/', 'FAQPage').mainEntity as Node[]
    expect(questions).toHaveLength(faqData.length)
    questions.forEach((q, i) => {
      const answer = String((q.acceptedAnswer as Node).text)
      expect([q.name, answer]).toEqual([faqData[i].question, faqData[i].answer])
      expect(html['/faq/']).toContain(escapeHtml(String(q.name)))
      expect(html['/faq/']).toContain(escapeHtml(answer))
    })
  })
})

describe('StructuredData', () => {
  it('escapes "<" so no string in the data can close the script', () => {
    const data = { text: '</script><script>alert(1)</script>' }
    const markup = renderToStaticMarkup(<StructuredData data={data} />)
    expect(markup).toBe(
      '<script type="application/ld+json">{"text":"\\u003c/script>\\u003cscript>alert(1)\\u003c/script>"}</script>'
    )
    expect(JSON.parse(jsonLdBlocks(markup)[0])).toEqual(data)
  })
})
