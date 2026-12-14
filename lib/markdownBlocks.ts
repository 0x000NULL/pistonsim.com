/** A block of a plain markdown document */
export type MarkdownBlock =
  | { kind: 'h1' | 'h2' | 'p'; text: string }
  | { kind: 'ul'; items: string[] }

/**
 * Splits a markdown document into headings, paragraphs and bullet lists, keeping
 * every word. Hard-wrapped lines are joined with a space.
 *
 * shortcut: block level only ('#', '##', '- ' lists, paragraphs); no inline syntax,
 * no nesting. Extend it if a licence text ever uses more.
 */
export function parseMarkdownBlocks(markdown: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = []
  for (const chunk of markdown.replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    const lines = chunk
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
    if (lines.length === 0) continue
    const [first] = lines
    if (first.startsWith('# ')) {
      blocks.push({ kind: 'h1', text: first.slice(2) })
    } else if (first.startsWith('## ')) {
      blocks.push({ kind: 'h2', text: first.slice(3) })
    } else if (first.startsWith('- ')) {
      const items: string[] = []
      for (const line of lines) {
        if (line.startsWith('- ')) items.push(line.slice(2))
        else items[items.length - 1] += ` ${line}`
      }
      blocks.push({ kind: 'ul', items })
    } else {
      blocks.push({ kind: 'p', text: lines.join(' ') })
    }
  }
  return blocks
}
