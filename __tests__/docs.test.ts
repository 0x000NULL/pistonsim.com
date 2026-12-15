/**
 * @jest-environment node
 */
import fs from 'node:fs'
import path from 'node:path'
import sitemap from '@/app/sitemap'
import cliFacts from '@/lib/cli.generated.json'
import { DOC_PAGES, cliCommands, cliOptions, docHref, loadDoc } from '@/lib/docs'
import { githubSlug, renderMarkdown } from '@/lib/markdown'
import { release } from '@/lib/release'

const SITE = 'https://pistonsim.com'
const html = new Map<string, string>(
  DOC_PAGES.filter((p) => p.files.length).map((p) => [p.path, loadDoc(p).html] as const)
)

describe('renderMarkdown', () => {
  const render = (md: string, link = docHref): string =>
    renderMarkdown(md, { link, ids: new Map() })

  it("gives headings GitHub's ids, numbering repeats, and never renders an h1", () => {
    expect(githubSlug('Interpreting power/torque curves')).toBe('interpreting-powertorque-curves')
    expect(render('# Top\n\n## A `b` c\n\n## A `b` c\n')).toBe(
      '<h2 id="top">Top</h2>\n<h2 id="a-b-c">A <code>b</code> c</h2>\n<h2 id="a-b-c-1">A <code>b</code> c</h2>\n'
    )
  })

  it('points links at the site page that publishes the file, and unlinks the rest', () => {
    expect(render('[q](quickstart.md#exporting-csv) [s](../../src/cli/CLI.cpp)')).toBe(
      '<p><a href="/docs/quick-start/#exporting-csv">q</a> s</p>\n'
    )
  })

  it('wraps tables so they scroll on narrow screens', () => {
    expect(render('| a |\n|---|\n| 1 |\n')).toMatch(/^<div class="doc-table" tabindex="0"><table>/)
  })
})

describe('the docs pages', () => {
  const paths = sitemap().map((e) => e.url.slice(SITE.length))

  it.each(DOC_PAGES.map((p) => [p.path, p] as const))(
    '%s: is in the sitemap, with a short title',
    (at, page) => {
      expect(paths).toContain(at)
      const title = page.title.includes('PISTON') ? page.title : `${page.title} | PISTON`
      expect(title.length).toBeLessThanOrEqual(60)
      for (const f of page.files)
        expect(fs.existsSync(path.join('content/docs', release.version, f))).toBe(true)
    }
  )

  it('have unique titles and descriptions', () => {
    expect(new Set(DOC_PAGES.map((p) => p.title)).size).toBe(DOC_PAGES.length)
    expect(new Set(DOC_PAGES.map((p) => p.description)).size).toBe(DOC_PAGES.length)
  })

  it('link only to anchors that exist on the page they name', () => {
    const broken: string[] = []
    for (const [at, body] of html)
      for (const [, href] of body.matchAll(/<a href="([^"]*#[^"]*)"/g)) {
        const [route, hash] = href.split('#')
        const target = route ? html.get(route) : body
        if (target !== undefined && !target.includes(`id="${hash}"`))
          broken.push(`${at} -> ${href}`)
      }
    expect(broken).toEqual([])
  })

  it('carry no planning text, ticket ids or source-build paths', () => {
    const banned =
      /Phase [2-5]|PIS-\d|ULTRAPLAN|build[\\/]bin|\bcmake\b|configs\/engines|\.\/build\b|path2/
    for (const [at, body] of html) expect([at, body.match(banned)?.[0]]).toEqual([at, undefined])
  })
})

describe('the command-line reference', () => {
  it("names the same commands and options as the release's lib/cli.generated.json", () => {
    const shown = [
      ...cliCommands('help-all.txt').filter((c) => c.name !== 'parts'),
      ...cliCommands('parts-help-all.txt').map((c) => ({ ...c, name: `parts ${c.name}` })),
    ]
    const facts: Record<string, string[]> = cliFacts
    expect(shown.map((c) => c.name).sort()).toEqual(
      Object.keys(facts)
        .filter((k) => k !== 'parts')
        .sort()
    )
    for (const c of shown)
      expect([c.name, cliOptions(c.help).sort()]).toEqual([c.name, [...facts[c.name]].sort()])
  })
})
