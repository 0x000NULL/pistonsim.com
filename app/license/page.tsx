import fs from 'node:fs'
import path from 'node:path'
import { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import LegalLayout from '@/components/LegalLayout'
import { parseMarkdownBlocks } from '@/lib/markdownBlocks'
import { release } from '@/lib/release'

export const metadata: Metadata = pageMetadata(
  'PISTON End-User License Agreement (EULA)',
  'The end-user licence for PISTON release binaries: free to run for any purpose, including commercial use. No redistribution or reverse engineering.'
)

/** EULA.md from the current release package, copied byte for byte (read at build time) */
const eula = fs.readFileSync(
  path.join(process.cwd(), 'content', 'legal', `EULA-${release.version}.md`),
  'utf8'
)

export default function LicensePage(): React.ReactElement {
  const [heading, ...body] = parseMarkdownBlocks(eula)
  const title = heading.kind === 'h1' ? heading.text : 'PISTON End-User Licence Agreement'

  return (
    <LegalLayout path="/license/" title={title} lastUpdated={release.date}>
      <div className="space-y-6 text-text-secondary">
        <p className="text-text-tertiary text-sm">
          This is the licence shipped as EULA.md in every release package.
        </p>
        {body.map((block, i) => {
          switch (block.kind) {
            case 'h1':
            case 'h2':
              return (
                <h2 key={i} className="font-display font-bold text-2xl text-text-primary pt-6">
                  {block.text}
                </h2>
              )
            case 'ul':
              return (
                <ul key={i} className="list-disc pl-6 space-y-2">
                  {block.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              )
            default:
              return <p key={i}>{block.text}</p>
          }
        })}
      </div>
    </LegalLayout>
  )
}
