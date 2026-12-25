import type { MetadataRoute } from 'next'
import { DOC_PAGES, DOCS_MODIFIED } from '@/lib/docs'

export const dynamic = 'force-static'

// Every page changed in the truth pass, so all start at its deploy date. From then on, change a
// page's date only when its text changes; never use the build time (new Date()).
const TRUTH_PASS = '2026-12-14' // set to the deploy date of the truth pass when it merges
const RELEASE_DATE = '2026-12-24' // 0.2.1-alpha, on every page that names the release or its figures
const pages: [path: string, lastModified: string][] = [
  ['/', RELEASE_DATE],
  ['/download/', RELEASE_DATE],
  ['/features/', RELEASE_DATE],
  ['/docs/', DOCS_MODIFIED],
  ...DOC_PAGES.map((p): [string, string] => [p.path, DOCS_MODIFIED]),
  ['/docs/accuracy/', RELEASE_DATE],
  ['/docs/examples/ford-coyote-50/', RELEASE_DATE],
  ['/faq/', RELEASE_DATE],
  ['/about/', RELEASE_DATE],
  ['/pricing/', TRUTH_PASS],
  ['/vs/', RELEASE_DATE],
  ['/vs/engine-simulator-angethegreat/', RELEASE_DATE],
  ['/changelog/', RELEASE_DATE],
  ['/changelog/0-2-1-alpha/', RELEASE_DATE],
  ['/changelog/0-1-0-alpha/', RELEASE_DATE],
  ['/contact/', TRUTH_PASS],
  ['/terms/', TRUTH_PASS],
  ['/privacy/', TRUTH_PASS],
  ['/license/', RELEASE_DATE],
  ['/trademarks/', '2026-12-14'],
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({
    url: `https://pistonsim.com${path}`,
    lastModified,
  }))
}
