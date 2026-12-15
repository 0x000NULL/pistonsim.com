import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { DOC_PAGES, type DocPage } from '@/lib/docs'
import { accuracyParagraph, definition, platformLine, release } from '@/lib/release'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbs, pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'PISTON Docs: User Guide, CLI and Physics Reference',
  `The PISTON ${release.version} docs: quick start, engine configuration, the virtual dyno, reading results, the command line, troubleshooting, and the physics reference.`
)

const h2 = 'font-mono text-2xl md:text-3xl font-bold mb-6'
const prose = 'text-text-secondary leading-relaxed'
const link = 'text-accent-primary hover:text-accent-tertiary underline'
const code = 'text-accent-tertiary'

const label = (p: DocPage): string => breadcrumbs(p.path).slice(-1)[0].label
const physics = (p: DocPage): boolean =>
  p.path.startsWith('/docs/physics/') || p.path === '/docs/limitations/'
const userGuide = DOC_PAGES.filter((p) => !physics(p))
const physicsPages = DOC_PAGES.filter(physics)

function PageList({ pages }: { pages: DocPage[] }): React.ReactElement {
  return (
    <ul className="space-y-4">
      {pages.map((p) => (
        <li key={p.path} className={prose}>
          <Link href={p.path} className={`${link} font-mono`}>
            {label(p)}
          </Link>
          : {p.description}
        </li>
      ))}
    </ul>
  )
}

export default function DocsPage(): React.ReactElement {
  return (
    <>
      {/* Here, not in a layout: a layout on /docs/ would also wrap the pages nested under it */}
      <StructuredData data={pageGraph('/docs/')} />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        <div className="container-custom py-20 md:py-32 max-w-4xl space-y-16">
          <header>
            <Breadcrumb items={breadcrumbs('/docs/')} className="mb-8" />
            <h1 className="font-mono text-4xl md:text-6xl font-bold mb-6">
              PISTON engine simulator documentation
            </h1>
            <p className={`${prose} mb-4`}>{definition}</p>
            <p className={`${prose} mb-4`}>
              These pages are the user guide and physics reference shipped inside the download, for
              release {release.version} ({release.date}). The download includes a GUI (
              <code className={code}>bin\piston-gui.exe</code>) and a command-line tool (
              <code className={code}>bin\piston.exe</code>). {platformLine}
            </p>
            <p className={prose}>
              New to PISTON? Start with the{' '}
              <Link href="/docs/quick-start/" className={link}>
                quick start
              </Link>
              .
            </p>
          </header>

          <section aria-labelledby="user-guide">
            <h2 id="user-guide" className={h2}>
              User guide
            </h2>
            <PageList pages={userGuide} />
          </section>

          <section aria-labelledby="physics">
            <h2 id="physics" className={h2}>
              Physics reference
            </h2>
            <PageList pages={physicsPages} />
          </section>

          <section aria-labelledby="accuracy">
            <h2 id="accuracy" className={h2}>
              Accuracy and an example report
            </h2>
            <p className={`${prose} mb-4`}>{accuracyParagraph}</p>
            <ul className={`${prose} space-y-4`}>
              <li>
                <Link href="/docs/accuracy/" className={`${link} font-mono`}>
                  Accuracy
                </Link>
                : every engine&apos;s simulated and reference peaks, the misses and the method.
              </li>
              <li>
                <Link href="/docs/examples/ford-coyote-50/" className={`${link} font-mono`}>
                  Example report
                </Link>
                : the HTML report <code className={code}>bin\piston.exe report</code> writes for the
                Ford Coyote 5.0.
              </li>
            </ul>
          </section>

          <section aria-labelledby="students">
            <h2 id="students" className={h2}>
              For students and home builders
            </h2>
            <div className={`${prose} space-y-4`}>
              <p>
                PISTON is built for comparing builds and seeing trends. Before you base coursework
                or a build on its numbers, know what release {release.version} does not model (all
                of it from{' '}
                <Link href="/docs/limitations/" className={link}>
                  Known limitations
                </Link>
                ):
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  Gas exchange is not simulated: there is no valve flow, no blowdown and no in-cycle
                  ram or inertia effect.
                </li>
                <li>
                  Volumetric efficiency comes from a calibrated correlation, not gas dynamics: a
                  curve in rpm shaped by valve area, cam duration and valve count. It scales torque
                  linearly, so it drives every reported number.
                </li>
                <li>
                  A 1-D intake model runs beside that correlation, but only the normalised shape of
                  its result reaches the answer, weighted 0.20 by default, and it has no
                  runner-momentum term.
                </li>
                <li>
                  Valve springs, float and surge have no model, and peak power and torque are the
                  only figures checked against published data: curve shape and part throttle are not
                  validated.
                </li>
              </ul>
              <p>
                On lab and shared PCs, the{' '}
                <Link href="/license/" className={link}>
                  licence
                </Link>{' '}
                shipped with release {release.version} grants a licence &ldquo;to install and run
                the Software on machines you control, for any purpose, including commercial
                use.&rdquo; It also says you may not &ldquo;redistribute, publish, re-host, sell, or
                otherwise make the Software or the release package available to third
                parties&rdquo;, so point others to the{' '}
                <Link href="/download/" className={link}>
                  download page
                </Link>{' '}
                rather than passing on a copy.
              </p>
            </div>
          </section>

          <section aria-labelledby="more-help">
            <h2 id="more-help" className={h2}>
              More help
            </h2>
            <ul className={`${prose} space-y-3`}>
              <li>
                <Link href="/faq/" className={link}>
                  FAQ
                </Link>
                : platform, accuracy and licence questions.
              </li>
              <li>
                <Link href="/changelog/" className={link}>
                  Release notes
                </Link>
                : what shipped in each release and what is still unvalidated.
              </li>
              <li>
                Report a bug on{' '}
                <a
                  href="https://github.com/pistonsim/piston/issues/new?template=bug_report.md"
                  className={link}
                >
                  GitHub
                </a>{' '}
                or email{' '}
                <a href="mailto:support@pistonsim.com" className={link}>
                  support@pistonsim.com
                </a>
                , with the output of <code className={code}>bin\piston.exe version</code>.
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
