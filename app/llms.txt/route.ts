import { DOC_PAGES } from '@/lib/docs'
import { faqData } from '@/lib/faq'
import {
  accuracyCsvUrl,
  accuracyParagraph,
  definition,
  downloadUrl,
  freeAnswer,
  platformLine,
  release,
  sizeMB,
} from '@/lib/release'

// The static export writes this route to out/llms.txt
export const dynamic = 'force-static'

const SITE = 'https://pistonsim.com'

const PAGES: [path: string, label: string][] = [
  ['/download/', 'Download for Windows, checksums and system requirements'],
  ['/features/', 'Features'],
  ['/docs/', 'Docs: the user guide and physics reference shipped in the release'],
  ...DOC_PAGES.map((p): [string, string] => [p.path, p.title]),
  ['/docs/accuracy/', "How accurate PISTON is: every engine's result, the misses and the method"],
  [accuracyCsvUrl, 'The per-engine accuracy table as CSV (CC BY 4.0)'],
  ['/docs/examples/ford-coyote-50/', 'An HTML report PISTON wrote, for the Ford Coyote 5.0'],
  ['/faq/', 'FAQ'],
  ['/pricing/', 'Is PISTON free?'],
  ['/license/', `End-user licence of release ${release.version}`],
  ['/changelog/', 'Release notes'],
  [`/changelog/${release.version.replace(/\./g, '-')}/`, `Release notes for ${release.version}`],
  ['/vs/', 'How PISTON compares with other engine simulation tools'],
  ['/vs/engine-simulator-angethegreat/', 'PISTON vs Engine Simulator by AngeTheGreat'],
  ['/shops/', 'For shops with an engine dyno: become a validation partner'],
  ['/trademarks/', 'Trademarks and no-affiliation notice'],
  ['/contact/', 'Contact and support'],
]

/**
 * /llms.txt (llmstxt.org): one correct summary of PISTON for agents and pasted-URL chats. It is
 * built from lib/release.ts and lib/faq.ts, the same facts the pages read, so it cannot go stale.
 */
export function GET(): Response {
  const summary = [definition, freeAnswer, accuracyParagraph]
  const body = [
    '# PISTON engine simulator',
    `> ${definition}`,
    platformLine,
    freeAnswer,
    accuracyParagraph,
    '## Download',
    [release.installer, release.portable]
      .map((f) => `- [${f.label}](${SITE}${downloadUrl(f)}): ${sizeMB(f)} MB, SHA-256 ${f.sha256}`)
      .join('\n'),
    '## Pages',
    PAGES.map(([path, label]) => `- [${label}](${SITE}${path})`).join('\n'),
    '## FAQ',
    faqData
      .filter((q) => !summary.includes(q.answer)) // already stated above
      .map((q) => `- [${q.question}](${SITE}/faq/#${q.id}): ${q.answer.replace(/\n/g, '\n  ')}`)
      .join('\n'),
  ].join('\n\n')
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
