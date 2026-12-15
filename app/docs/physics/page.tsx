import Link from 'next/link'
import DocArticle, { docMetadata } from '@/components/DocArticle'
import { DOC_PAGES } from '@/lib/docs'
import { breadcrumbs } from '@/lib/structuredData'

const PATH = '/docs/physics/'
export const metadata = docMetadata(PATH)

const link = 'text-accent-primary hover:text-accent-tertiary underline'
const topics = DOC_PAGES.filter((p) => p.path.startsWith(PATH) && p.path !== PATH)

export default function PhysicsPage(): React.ReactElement {
  return (
    <DocArticle path={PATH} heading="PISTON engine simulator physics reference">
      <div className="space-y-4 text-text-secondary leading-relaxed">
        <p>
          How PISTON turns an engine description into power and torque: each model, its equations
          and assumptions, and the papers and textbooks it comes from. These pages are the physics
          documents shipped in <code className="text-accent-tertiary">docs\physics</code> in the
          download.
        </p>
        <h2 className="font-mono text-2xl md:text-3xl font-bold text-text-primary pt-4">
          Physics topics
        </h2>
        <ul className="space-y-4">
          {topics.map((p) => (
            <li key={p.path}>
              <Link href={p.path} className={`${link} font-mono`}>
                {breadcrumbs(p.path).slice(-1)[0].label}
              </Link>
              : {p.description}
            </li>
          ))}
        </ul>
        <p>
          What the models leave out is on{' '}
          <Link href="/docs/limitations/" className={link}>
            Known limitations
          </Link>
          , and how close their results come to published figures is on{' '}
          <Link href="/docs/accuracy/" className={link}>
            Accuracy
          </Link>
          .
        </p>
      </div>
    </DocArticle>
  )
}
