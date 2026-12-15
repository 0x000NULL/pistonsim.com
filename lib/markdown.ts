import { Marked } from 'marked'

/** GitHub's heading id: lower case, punctuation dropped, each space a hyphen */
export function githubSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-')
}

const textOf = (html: string): string =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
const attr = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

export interface RenderOptions {
  /** The site URL for a link's href; null renders the link's text without a link */
  link: (href: string) => string | null
  /** Heading levels to add: a second file on one page sits a level below the first */
  shift?: number
  /** Heading ids used so far on the page, shared by every file rendered onto it */
  ids: Map<string, number>
}

/**
 * Renders a shipped Markdown file to HTML, at build time only. Headings get GitHub's ids,
 * numbered when repeated on a page, so the docs' own #anchors keep working; no heading renders
 * above h2, since the page owns its h1. Tables scroll sideways on narrow screens.
 */
export function renderMarkdown(markdown: string, { link, shift = 0, ids }: RenderOptions): string {
  const marked = new Marked({ gfm: true })
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens)
        const base = githubSlug(textOf(inner))
        const n = ids.get(base) ?? 0
        ids.set(base, n + 1)
        const level = Math.min(6, Math.max(2, depth + shift))
        return `<h${level} id="${n ? `${base}-${n}` : base}">${inner}</h${level}>\n`
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens)
        const to = link(href)
        if (to === null) return inner
        const titled = title ? ` title="${attr(title)}"` : ''
        return `<a href="${attr(to)}"${titled}>${inner}</a>`
      },
    },
  })
  return (marked.parse(markdown, { async: false }) as string)
    .replace(/<table>/g, '<div class="doc-table" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>')
}
