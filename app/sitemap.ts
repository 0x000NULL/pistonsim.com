import type { MetadataRoute } from 'next'
import { DOC_PAGES, DOCS_MODIFIED } from '@/lib/docs'

export const dynamic = 'force-static'

// Every page changed in the truth pass, so all start at its deploy date. From then on, change a
// page's date only when its text changes; never use the build time (new Date()).
const TRUTH_PASS = '2026-12-14' // set to the deploy date of the truth pass when it merges
const pages: [path: string, lastModified: string][] = [
  ['/', TRUTH_PASS],
  ['/download/', TRUTH_PASS],
  ['/features/', TRUTH_PASS],
  ['/docs/', DOCS_MODIFIED],
  ...DOC_PAGES.map((p): [string, string] => [p.path, DOCS_MODIFIED]),
  ['/docs/accuracy/', '2026-12-14'],
  ['/docs/examples/ford-coyote-50/', '2026-12-14'],
  ['/faq/', TRUTH_PASS],
  ['/about/', TRUTH_PASS],
  ['/pricing/', TRUTH_PASS],
  ['/vs/', TRUTH_PASS],
  ['/vs/engine-simulator-angethegreat/', '2026-12-14'],
  ['/changelog/', TRUTH_PASS],
  ['/changelog/0-1-0-alpha/', '2026-12-14'],
  ['/contact/', TRUTH_PASS],
  ['/terms/', TRUTH_PASS],
  ['/privacy/', TRUTH_PASS],
  ['/license/', TRUTH_PASS],
  ['/trademarks/', '2026-12-14'],
  ['/shops/', '2026-12-14'],
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({
    url: `https://pistonsim.com${path}`,
    lastModified,
  }))
}
