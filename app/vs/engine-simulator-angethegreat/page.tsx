import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import Breadcrumb from '@/components/Breadcrumb'
import PageJsonLd from '@/components/PageJsonLd'
import { Cite as CiteIn, SourceList } from '@/components/Sources'
import { CHECKED, type SourceId } from '@/lib/comparisons'
import { accuracy, definition, platformLine, release } from '@/lib/release'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  'PISTON vs Engine Simulator (AngeTheGreat): Sound vs Numbers',
  'Engine Simulator by AngeTheGreat is built for engine sound; PISTON for power and torque figures with a published error. The two side by side, with sources.'
)

const H1 = 'PISTON vs Engine Simulator by AngeTheGreat'

// Footnote order on this page
const ORDER = [
  'esReadme',
  'esLicense',
  'esEngines',
  'ceReadme',
  'esSteam',
] as const satisfies readonly SourceId[]

const Cite = ({ ids }: { ids: SourceId[] }): React.ReactElement => (
  <CiteIn ids={ids} order={ORDER} />
)

const link = 'text-accent-primary hover:underline'
const h2 = 'font-display font-bold text-3xl text-cyan mb-6'
const card = 'border-2 border-dashed border-border p-6 bg-background-secondary'

const ROWS: [label: string, engineSimulator: React.ReactNode, piston: React.ReactNode][] = [
  [
    'Price',
    <>
      Free download (Community Edition)
      <Cite ids={['ceReadme']} />. A newer version is listed on Steam with no price or release date
      yet
      <Cite ids={['ceReadme', 'esSteam']} />.
    </>,
    <>
      Free, including commercial use.{' '}
      <Link href="/license/" className={link}>
        Read the licence
      </Link>
    </>,
  ],
  [
    'Platform',
    <>
      Windows
      <Cite ids={['ceReadme', 'esSteam']} />
    </>,
    '64-bit Windows only',
  ],
  [
    'What it models',
    <>
      A real-time engine simulation built for engine audio and response. Its dyno and RPM hold
      measure horsepower and torque at a chosen speed
      <Cite ids={['esReadme']} />.
    </>,
    'A simulated dyno pull: power and torque curves across the rev range, from a crank-angle cycle model',
  ],
  [
    'Sound',
    <>
      Yes, in real time
      <Cite ids={['esReadme']} />
    </>,
    'None',
  ],
  [
    'Published accuracy',
    <>
      None. Its README says not to expect accurate figures for engineering or tuning
      <Cite ids={['esReadme']} />.
    </>,
    <>
      {accuracy.powerMape}% average peak-power error and {accuracy.torqueMape}% peak-torque error
      across {accuracy.engines} engines.{' '}
      <Link href="/faq/#accuracy" className={link}>
        How it is measured
      </Link>
    </>,
  ],
  [
    'File formats',
    <>
      Engines are scripts in .mr files
      <Cite ids={['esEngines']} />
    </>,
    <>
      Engine configs in JSON; results as CSV, JSON or a one-page HTML report.{' '}
      <Link href="/docs/" className={link}>
        Docs
      </Link>
    </>,
  ],
  [
    'Licence',
    <>
      The original is under the MIT licence, with its source on GitHub
      <Cite ids={['esLicense']} />. The Community Edition repository distributes the app without
      source code
      <Cite ids={['ceReadme']} />.
    </>,
    <>
      Free to use under the licence shipped with it; the source code is proprietary.{' '}
      <Link href="/license/" className={link}>
        Licence
      </Link>
    </>,
  ],
  [
    'Status',
    <>
      The Community Edition is &quot;no longer actively maintained&quot;; a newer version is in
      development
      <Cite ids={['ceReadme', 'esSteam']} />.
    </>,
    `Early alpha: ${release.version}, released ${release.date}`,
  ],
]

export default function EngineSimulatorComparison(): React.ReactElement {
  return (
    <>
      <PageJsonLd path="/vs/engine-simulator-angethegreat/" name={H1} dateModified={CHECKED} />
      <Header />
      <main id="main-content" tabIndex={-1} className="focus:outline-none min-h-screen pt-24">
        <div className="container-custom mx-auto max-w-5xl px-4 py-16 space-y-16">
          <section className="space-y-6">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Compare', href: '/vs/' },
                { label: 'PISTON vs Engine Simulator' },
              ]}
            />
            <h1 className="font-display font-bold text-4xl md:text-6xl text-cyan leading-[1.1] tracking-tight">
              {H1}
            </h1>
            <p className="text-text-secondary text-lg">
              Engine Simulator by AngeTheGreat and PISTON both simulate a running engine, but they
              do different jobs. Engine Simulator is a real-time simulation built to produce engine
              audio and show how an engine responds: you start it, rev it, put it on its dyno and
              listen
              <Cite ids={['esReadme']} />. Its README is plain that it is &quot;NOT a scientific
              tool&quot;
              <Cite ids={['esReadme']} />.
            </p>
            <p className="text-text-secondary text-lg">
              {definition} It makes no sound. In exchange, it publishes how far its peak figures are
              from published ratings.
            </p>
            <p className="text-text-tertiary text-sm">
              Last reviewed {CHECKED}. PISTON is our product; every fact about Engine Simulator
              links to its source.
            </p>
          </section>

          <section aria-labelledby="side-by-side">
            <h2 id="side-by-side" className={h2}>
              Side by side
            </h2>
            <div className="overflow-x-auto border-2 border-dashed border-border">
              <table className="w-full min-w-[40rem] text-sm text-left">
                <caption className="sr-only">Engine Simulator and PISTON compared</caption>
                <thead className="bg-background-secondary font-mono text-text-primary">
                  <tr>
                    <td className="p-3" />
                    <th scope="col" className="p-3">
                      Engine Simulator
                    </th>
                    <th scope="col" className="p-3">
                      PISTON
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-text-secondary align-top">
                  {ROWS.map(([label, engineSimulator, piston]) => (
                    <tr key={label}>
                      <th scope="row" className="p-3 font-medium text-text-primary">
                        {label}
                      </th>
                      <td className="p-3">{engineSimulator}</td>
                      <td className="p-3">{piston}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="which" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <h2 id="which" className="sr-only">
              Which one to use
            </h2>
            <div className={card}>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                Use Engine Simulator if…
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary">
                <li>
                  you want to hear an engine idle, rev and pull, in real time
                  <Cite ids={['esReadme']} />;
                </li>
                <li>
                  you want to build an engine and play with it like a game
                  <Cite ids={['ceReadme']} />;
                </li>
                <li>
                  you don&apos;t need figures for engineering or tuning decisions
                  <Cite ids={['esReadme']} />.
                </li>
              </ul>
            </div>
            <div className={`${card} border-accent-primary`}>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                Use PISTON if…
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary">
                <li>you want power and torque curves to compare builds before a dyno session;</li>
                <li>
                  you want to know how far the figures can be off: the accuracy table in the
                  download covers {accuracy.engines} engines and lists every miss;
                </li>
                <li>
                  you want results you can keep and script: CSV, JSON and HTML output from a
                  command-line tool, or a Windows GUI;
                </li>
                <li>and you can live with no sound and an early alpha.</li>
              </ul>
            </div>
          </section>

          <section aria-labelledby="same-engine" className="max-w-4xl">
            <h2 id="same-engine" className={h2}>
              How to try the same engine in both
            </h2>
            <p className="text-text-secondary mb-4">
              The two describe engines differently, as .mr scripts in Engine Simulator
              <Cite ids={['esEngines']} /> and JSON configs in PISTON, and there is no converter. So
              compare like with like:
            </p>
            <ol className="list-decimal pl-6 space-y-3 text-text-secondary">
              <li>Match the basics first: cylinders, bore, stroke and compression ratio.</li>
              <li>
                In Engine Simulator, enable the dyno (D) and the RPM hold (H), set the speed by
                holding G and scrolling, and press I to show the dyno figures
                <Cite ids={['esReadme']} />.
              </li>
              <li>
                In PISTON, run{' '}
                <code className="font-mono text-accent-tertiary">
                  {'bin\\piston.exe simulate -c <config.json>'}
                </code>{' '}
                and read the same speeds from the table it prints.
              </li>
              <li>Expect the figures to differ: the two model an engine in different ways.</li>
            </ol>
          </section>

          <section aria-labelledby="sources">
            <h2 id="sources" className={h2}>
              Sources
            </h2>
            <SourceList order={ORDER} />
            <p className="text-text-secondary mt-6">
              <Link href="/vs/" className={link}>
                PISTON vs other engine simulators
              </Link>
              : DynoSim6, Dynomation-6, GT-POWER, WAVE and more.
            </p>
          </section>

          <section className="text-center border-2 border-dashed border-accent-primary p-10 bg-background-secondary">
            <h2 className="font-display font-bold text-3xl text-cyan mb-4">Try PISTON</h2>
            <p className="text-text-secondary mb-8">
              Use it to compare builds and understand trends, not instead of a dyno.
            </p>
            <Button href="/download/" size="lg">
              Download for Windows (free)
            </Button>
            <p className="text-text-tertiary text-sm mt-4">{platformLine}</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
