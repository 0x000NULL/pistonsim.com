import fs from 'node:fs'
import path from 'node:path'
import { parseMarkdownBlocks } from '@/lib/markdownBlocks'
import { release } from '@/lib/release'

const words = (text: string) => text.split(/\s+/).filter(Boolean)

describe('parseMarkdownBlocks', () => {
  it('splits headings, paragraphs and wrapped list items', () => {
    expect(parseMarkdownBlocks('# T\n\n## S\n\nOne\ntwo.\n\n- a\n  b\n- c\n')).toEqual([
      { kind: 'h1', text: 'T' },
      { kind: 'h2', text: 'S' },
      { kind: 'p', text: 'One two.' },
      { kind: 'ul', items: ['a b', 'c'] },
    ])
  })

  it('keeps every word of the shipped EULA that /license/ shows', () => {
    const eula = fs.readFileSync(
      path.join(process.cwd(), 'content', 'legal', `EULA-${release.version}.md`),
      'utf8'
    )
    const rendered = parseMarkdownBlocks(eula).flatMap((block) =>
      block.kind === 'ul' ? block.items : [block.text]
    )
    const source = eula.replace(/^(#{1,2}|-) /gm, '')
    expect(words(rendered.join(' '))).toEqual(words(source))
  })
})
