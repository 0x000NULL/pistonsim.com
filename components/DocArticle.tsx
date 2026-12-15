import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { DOC_PAGES, DOCS_MODIFIED, docPage, loadDoc } from '@/lib/docs'
import { release } from '@/lib/release'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbs, pageGraph, techArticle, type InnerPath } from '@/lib/structuredData'

/** A docs page's metadata, from its entry in lib/docs.ts */
export function docMetadata(path: string): Metadata {
  const page = docPage(path)
  return pageMetadata(page.title, page.description)
}

const label = (path: InnerPath): string => breadcrumbs(path).slice(-1)[0].label
const link = 'text-accent-primary hover:text-accent-tertiary underline'

interface DocArticleProps {
  path: string
  /** The h1 of a page written here; a page built from shipped files takes its first heading */
  heading?: string
  /** Written for the site; shown before the shipped text */
  children?: React.ReactNode
}

/**
 * A docs page: the shipped Markdown of the release, rendered at build time (no client JS), under a
 * breadcrumb and a line saying which release it applies to, with previous and next links in
 * reading order and a TechArticle in the page's JSON-LD graph.
 */
export default function DocArticle({
  path,
  heading,
  children,
}: DocArticleProps): React.ReactElement {
  const page = docPage(path)
  const doc = page.files.length ? loadDoc(page) : null
  const h1 = heading ?? doc?.heading
  if (!h1) throw new Error(`docs: ${path} has no heading`)
  const i = DOC_PAGES.indexOf(page)
  const [prev, next] = [DOC_PAGES[i - 1], DOC_PAGES[i + 1]]
  const graph = pageGraph(
    page.path,
    techArticle(page.path, {
      headline: h1,
      description: page.description,
      level: page.level,
      dateModified: DOCS_MODIFIED,
    })
  )

  return (
    <>
      <StructuredData data={graph} />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        <article className="container-custom py-20 md:py-32 max-w-4xl">
          <header className="mb-12">
            <Breadcrumb items={breadcrumbs(page.path)} className="mb-8" />
            <h1 className="font-mono text-3xl md:text-5xl font-bold mb-6">{h1}</h1>
            <p className="text-text-secondary">
              Applies to the PISTON engine simulator {release.version} ({release.date}).
              {page.files.length > 0 && (
                <>
                  {' '}
                  From{' '}
                  {page.files.map((f, n) => (
                    <span key={f}>
                      {n > 0 && ' and '}
                      <code className="text-accent-tertiary">docs\{f.replace(/\//g, '\\')}</code>
                    </span>
                  ))}{' '}
                  in the download.
                </>
              )}
            </p>
          </header>
          {children}
          {doc && <div className="doc-body" dangerouslySetInnerHTML={{ __html: doc.html }} />}
          <nav
            aria-label="Previous and next pages"
            className="mt-16 pt-8 border-t-2 border-dashed border-border flex flex-wrap justify-between gap-4 font-mono"
          >
            {prev ? (
              <Link href={prev.path} className={link}>
                ← {label(prev.path)}
              </Link>
            ) : (
              <Link href="/docs/" className={link}>
                ← All docs
              </Link>
            )}
            {next ? (
              <Link href={next.path} className={link}>
                {label(next.path)} →
              </Link>
            ) : (
              <Link href="/docs/" className={link}>
                All docs →
              </Link>
            )}
          </nav>
        </article>
      </main>
      <Footer />
    </>
  )
}
