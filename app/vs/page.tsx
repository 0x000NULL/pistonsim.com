import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import { Cite as CiteIn, SourceList } from '@/components/Sources'
import StructuredData from '@/components/StructuredData'
import { CHECKED, CHECKED_MONTH, type SourceId } from '@/lib/comparisons'
import { PUBLISHER, accuracy, definition, platformLine, release } from '@/lib/release'
import { breadcrumbs, pageGraph } from '@/lib/structuredData'

// Footnote order on this page
const ORDER = [
  'esReadme',
  'esLicense',
  'ceReadme',
  'esSteam',
  'msHome',
  'dynoSim6',
  'dynomation6',
  'msPrices',
  'eap',
  'gtPower',
  'gtEngine',
  'gtPlatforms',
  'gtXrt',
  'wave',
  'realis',
  'vectis',
  'converge',
  'lotus',
  'automation',
  'omni',
  'inch',
] as const satisfies readonly SourceId[]

const Cite = ({ ids }: { ids: SourceId[] }): React.ReactElement => (
  <CiteIn ids={ids} order={ORDER} />
)

const link = 'text-accent-primary hover:underline'
const h2 = 'font-display font-bold text-3xl text-cyan mb-6'
const card = 'border-2 border-dashed border-border p-6 bg-background-secondary'

interface Row {
  tool: React.ReactNode
  maker: React.ReactNode
  price: React.ReactNode
  platforms: React.ReactNode
  models: React.ReactNode
  accuracy: React.ReactNode
  bestFor: React.ReactNode
}

const ROWS: Row[] = [
  {
    tool: 'PISTON (ours)',
    maker: `${PUBLISHER}; built by Ethan Aldrich`,
    price: (
      <>
        Free, including commercial use.{' '}
        <Link href="/license/" className={link}>
          Read the licence
        </Link>
      </>
    ),
    platforms: '64-bit Windows',
    models:
      'Power and torque curves from engine geometry, with a crank-angle cycle model. No gas exchange simulation, no sound.',
    accuracy: (
      <>
        {accuracy.powerMape}% average peak-power error and {accuracy.torqueMape}% peak-torque error
        across {accuracy.engines} engines.{' '}
        <Link href="/docs/accuracy/" className={link}>
          How it is measured
        </Link>
      </>
    ),
    bestFor: 'Comparing builds by the numbers before a dyno session',
  },
  {
    tool: (
      <Link href="/vs/engine-simulator-angethegreat/" className={link}>
        Engine Simulator
      </Link>
    ),
    maker: (
      <>
        AngeTheGreat (Ange Yaghi)
        <Cite ids={['esLicense']} />
      </>
    ),
    price: (
      <>
        Free (Community Edition)
        <Cite ids={['ceReadme']} />. The Steam version has no price or release date yet
        <Cite ids={['esSteam']} />
      </>
    ),
    platforms: (
      <>
        Windows
        <Cite ids={['ceReadme', 'esSteam']} />
      </>
    ),
    models: (
      <>
        A real-time engine simulation built to produce engine audio and response
        <Cite ids={['esReadme']} />
      </>
    ),
    accuracy: (
      <>
        None. Its README calls it &quot;NOT a scientific tool&quot;
        <Cite ids={['esReadme']} />
      </>
    ),
    bestFor: (
      <>
        Hearing and feeling an engine
        <Cite ids={['esReadme']} />
      </>
    ),
  },
  {
    tool: 'DynoSim6',
    maker: (
      <>
        Motion Software
        <Cite ids={['dynoSim6']} />
      </>
    ),
    price: (
      <>
        $149.95
        <Cite ids={['msPrices']} />
      </>
    ),
    platforms: (
      <>
        Windows
        <Cite ids={['dynoSim6']} />
      </>
    ),
    models: (
      <>
        Engine dyno simulation with pressure-wave intake and exhaust modeling, turbochargers and
        superchargers, spark-ignition and diesel engines
        <Cite ids={['dynoSim6']} />
      </>
    ),
    accuracy: (
      <>
        Motion Software states: typically within 5% of dyno results
        <Cite ids={['msHome']} />
      </>
    ),
    bestFor: (
      <>
        Enthusiast builds; ships nearly 1,000 short-block configurations
        <Cite ids={['dynoSim6']} />
      </>
    ),
  },
  {
    tool: 'Dynomation-6',
    maker: (
      <>
        Motion Software
        <Cite ids={['dynomation6']} />
      </>
    ),
    price: (
      <>
        $599.95 (regularly $695.95)
        <Cite ids={['msPrices']} />
      </>
    ),
    platforms: (
      <>
        Windows
        <Cite ids={['dynomation6']} />
      </>
    ),
    models: (
      <>
        Full wave-dynamics simulation of intake and exhaust pressure waves and mass flow
        <Cite ids={['dynomation6']} />
      </>
    ),
    accuracy: (
      <>
        Motion Software states: typically within 5% of dyno results, or better
        <Cite ids={['msHome']} />
      </>
    ),
    bestFor: (
      <>
        Intake, exhaust and cam tuning; early versions date from 1993
        <Cite ids={['dynomation6']} />
      </>
    ),
  },
  {
    tool: 'Engine Analyzer Pro',
    maker: (
      <>
        Performance Trends
        <Cite ids={['eap']} />
      </>
    ),
    price: (
      <>
        $499.00 as a download; a free demo is available
        <Cite ids={['eap']} />
      </>
    ),
    platforms: (
      <>
        Windows
        <Cite ids={['eap']} />
      </>
    ),
    models: (
      <>
        Engine build-up simulation for cams, heads, intakes, turbochargers, superchargers and
        nitrous, with intake and exhaust pressure-wave tuning and valvetrain dynamics
        <Cite ids={['eap']} />
      </>
    ),
    accuracy: (
      <>
        No figure on the product page
        <Cite ids={['eap']} />
      </>
    ),
    bestFor: (
      <>
        Running a chain of hundreds of modifications in one calculation
        <Cite ids={['eap']} />
      </>
    ),
  },
  {
    tool: 'GT-POWER',
    maker: (
      <>
        Gamma Technologies
        <Cite ids={['gtPower']} />
      </>
    ),
    price: (
      <>
        Quote only
        <Cite ids={['gtPower']} />
      </>
    ),
    platforms: (
      <>
        Windows, Linux
        <Cite ids={['gtPlatforms']} />
      </>
    ),
    models: (
      <>
        1-D engine performance, gas exchange and combustion, including intake and exhaust manifold
        design and acoustics
        <Cite ids={['gtEngine', 'gtPower']} />
      </>
    ),
    accuracy: (
      <>
        No figure on the product page
        <Cite ids={['gtPower']} />
      </>
    ),
    bestFor: (
      <>
        Engine development; Gamma says all major engine manufacturers use it
        <Cite ids={['gtPower']} />
      </>
    ),
  },
  {
    tool: 'WAVE',
    maker: (
      <>
        Realis Simulation (formerly Ricardo Software)
        <Cite ids={['realis']} />
      </>
    ),
    price: (
      <>
        Quote only
        <Cite ids={['wave']} />
      </>
    ),
    platforms: (
      <>
        Not stated on the product page
        <Cite ids={['wave']} />
      </>
    ),
    models: (
      <>
        1-D CFD of engines: performance, combustion and emissions, acoustics, thermal analysis
        <Cite ids={['wave']} />
      </>
    ),
    accuracy: (
      <>
        No figure on the product page
        <Cite ids={['wave']} />
      </>
    ),
    bestFor: (
      <>
        Engine development and calibration; WAVE-RT runs faster than real time for controls work
        <Cite ids={['wave']} />
      </>
    ),
  },
]

const COLUMNS: [keyof Row, string][] = [
  ['maker', 'Maker'],
  ['price', `Price (checked ${CHECKED})`],
  ['platforms', 'Platforms'],
  ['models', 'What it models'],
  ['accuracy', 'Published accuracy'],
  ['bestFor', 'Best for'],
]

const JOBS: [job: string, tools: React.ReactNode][] = [
  [
    'Hear and feel an engine',
    <>
      Engine Simulator by AngeTheGreat, built to produce engine audio
      <Cite ids={['esReadme']} />
    </>,
  ],
  [
    'Play',
    <>
      Engine Simulator Community Edition, which its maker calls a game
      <Cite ids={['ceReadme']} />; Automation: The Car Company Tycoon Game, with engine design
      <Cite ids={['automation']} />
    </>,
  ],
  [
    'A quick number in a browser',
    <>
      Omni Calculator&apos;s horsepower calculator
      <Cite ids={['omni']} />; Inch Calculator&apos;s engine and transmission calculators
      <Cite ids={['inch']} />
    </>,
  ],
  [
    'Plan a build with numbers',
    <>
      PISTON (ours); DynoSim6
      <Cite ids={['dynoSim6']} />
    </>,
  ],
  [
    'Intake and exhaust tuning with 1-D gas dynamics',
    <>
      GT-POWER
      <Cite ids={['gtEngine']} />; WAVE
      <Cite ids={['wave']} />
    </>,
  ],
  [
    'In-cylinder CFD',
    <>
      CONVERGE, CFD for engine sprays and combustion
      <Cite ids={['converge']} />; VECTIS, with models for in-cylinder combustion
      <Cite ids={['vectis']} />
    </>,
  ],
  [
    'ECU and HIL work',
    <>
      GT-POWER-xRT, a real-time engine model for ECU calibration
      <Cite ids={['gtXrt']} />; WAVE-RT, for model-, software- and hardware-in-the-loop work
      <Cite ids={['wave']} />
    </>,
  ],
]

export default function ComparisonPage(): React.ReactElement {
  return (
    <>
      {/* Here, not in app/vs/layout.tsx: that layout also wraps the pages nested under /vs/ */}
      <StructuredData
        data={pageGraph('/vs/', {
          name: `PISTON engine simulator vs other engine simulators (${CHECKED_MONTH})`,
          dateModified: CHECKED,
        })}
      />
      <Header />
      <main id="main-content" tabIndex={-1} className="focus:outline-none min-h-screen pt-24">
        <div className="container-custom mx-auto max-w-6xl px-4 py-16 space-y-16">
          <section className="max-w-4xl space-y-6">
            <Breadcrumb items={breadcrumbs('/vs/')} className="mb-8" />
            <h1 className="font-display font-bold text-4xl md:text-6xl text-cyan leading-[1.1] tracking-tight">
              PISTON engine simulator vs other engine simulators ({CHECKED_MONTH})
            </h1>
            <p className="text-text-secondary text-lg">{definition}</p>
            <p className="text-text-secondary text-lg">
              For engine sound, Engine Simulator by AngeTheGreat is free and built for exactly that
              <Cite ids={['esReadme', 'ceReadme']} />. Motion Software&apos;s DynoSim6 and
              Dynomation-6 are paid Windows programs
              <Cite ids={['msPrices', 'dynoSim6', 'dynomation6']} /> from a vendor with a long track
              record: early versions of Dynomation date from 1993
              <Cite ids={['dynomation6']} />. For gas-dynamics work, engineers use 1-D codes such as
              GT-POWER or WAVE, which list no price
              <Cite ids={['gtEngine', 'gtPower', 'wave']} />.
            </p>
            <p className="text-text-tertiary text-sm">
              PISTON is our product. Every fact about another tool links to its source, each checked
              on {CHECKED}. Prices change; check the vendor before you buy.
            </p>
          </section>

          <section aria-labelledby="at-a-glance">
            <h2 id="at-a-glance" className={h2}>
              At a glance
            </h2>
            <div className="overflow-x-auto border-2 border-dashed border-border">
              <table className="w-full min-w-[60rem] text-sm text-left">
                <caption className="sr-only">
                  PISTON and other engine simulators: maker, price, platforms, what each models,
                  published accuracy and what each is best for
                </caption>
                <thead className="bg-background-secondary font-mono text-text-primary">
                  <tr>
                    <th scope="col" className="p-3">
                      Tool
                    </th>
                    {COLUMNS.map(([key, label]) => (
                      <th key={key} scope="col" className="p-3">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-text-secondary align-top">
                  {ROWS.map((row, i) => (
                    <tr key={i} className={i === 0 ? 'bg-accent-primary/5' : undefined}>
                      <th scope="row" className="p-3 font-mono font-bold text-text-primary">
                        {row.tool}
                      </th>
                      {COLUMNS.map(([key]) => (
                        <td key={key} className="p-3">
                          {row[key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 space-y-3 text-text-secondary">
              <p>
                Lotus Engine Simulation is no longer sold: Lotus Engineering stopped selling and
                supporting its engineering software products on 1 November 2023
                <Cite ids={['lotus']} />.
              </p>
              <p>
                <Link href="/vs/engine-simulator-angethegreat/" className={link}>
                  PISTON vs Engine Simulator by AngeTheGreat
                </Link>
                : the two side by side, and how to try one engine in both.
              </p>
            </div>
          </section>

          <section aria-labelledby="which-kind">
            <h2 id="which-kind" className={h2}>
              Which kind of engine software do you need?
            </h2>
            <div className="overflow-x-auto border-2 border-dashed border-border">
              <table className="w-full text-sm text-left">
                <caption className="sr-only">Engine software by the job it does</caption>
                <thead className="bg-background-secondary font-mono text-text-primary">
                  <tr>
                    <th scope="col" className="p-3">
                      The job
                    </th>
                    <th scope="col" className="p-3">
                      Tools that do it
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-text-secondary align-top">
                  {JOBS.map(([job, tools]) => (
                    <tr key={job}>
                      <th scope="row" className="p-3 font-medium text-text-primary">
                        {job}
                      </th>
                      <td className="p-3">{tools}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-text-secondary">
              PISTON fits one row: planning a build with numbers. It makes no sound, does not
              simulate gas exchange or in-cylinder flow, and does not run in real time for ECU or
              HIL work. PISTON is our product.
            </p>
          </section>

          <section aria-labelledby="which-one">
            <h2 id="which-one" className={h2}>
              Which one should you use?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-text-secondary">
              <div className={card}>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                  Use Engine Simulator if…
                </h3>
                <p>
                  you want to hear an engine idle and rev and feel how it responds, in real time,
                  and you don&apos;t need figures for engineering or tuning: its README says not to
                  expect them
                  <Cite ids={['esReadme']} />.
                </p>
              </div>
              <div className={card}>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                  Use DynoSim6 or Dynomation-6 if…
                </h3>
                <p>
                  you want intake and exhaust pressure-wave modeling and large cam and engine
                  libraries from a long-established vendor, at $149.95 or $599.95
                  <Cite ids={['dynoSim6', 'dynomation6', 'msPrices']} />.
                </p>
              </div>
              <div className={card}>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                  Use GT-POWER or WAVE if…
                </h3>
                <p>
                  you develop engines professionally and need 1-D gas dynamics, combustion and
                  emissions, acoustics, or real-time engine models for controls work
                  <Cite ids={['gtEngine', 'gtXrt', 'wave']} />.
                </p>
              </div>
              <div className={`${card} border-accent-primary`}>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                  Use PISTON if…
                </h3>
                <p>
                  you want free, numbers-first comparisons of builds on Windows, with an error
                  figure you can check: the accuracy table in the download covers {accuracy.engines}{' '}
                  engines and lists every miss. You also accept an early alpha with no sound and no
                  gas exchange simulation.
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="weaker">
            <h2 id="weaker" className={h2}>
              Where PISTON is weaker
            </h2>
            <ul className="space-y-3 text-text-secondary list-disc pl-6">
              <li>
                <strong className="text-text-primary">No wave dynamics.</strong> PISTON does not
                simulate gas exchange (no valve flow, blowdown or ram effects), so it can&apos;t
                tune runners or headers. DynoSim6 and Dynomation-6 model intake and exhaust pressure
                waves
                <Cite ids={['dynoSim6', 'dynomation6']} />, and GT-POWER and WAVE are 1-D
                gas-dynamics codes
                <Cite ids={['gtEngine', 'wave']} />.
              </li>
              <li>
                <strong className="text-text-primary">Early alpha.</strong> The current release is{' '}
                {release.version}, from {release.date}.
              </li>
              <li>
                <strong className="text-text-primary">A smaller library.</strong>{' '}
                {release.contents.engines} bundled engine configurations and a{' '}
                {release.contents.parts}-part catalogue that is still being audited, where DynoSim6
                ships nearly 1,000 short-block configurations
                <Cite ids={['dynoSim6']} />.
              </li>
              <li>
                <strong className="text-text-primary">Windows only.</strong> {platformLine}
              </li>
              <li>
                <strong className="text-text-primary">No sound.</strong> PISTON shows figures and
                curves; it makes no engine sound.
              </li>
              <li>
                <strong className="text-text-primary">Peak figures only.</strong> Its published
                error covers peak power and torque at wide-open throttle; curve shape and part
                throttle are not validated.{' '}
                <Link href="/docs/accuracy/" className={link}>
                  How accurate is PISTON?
                </Link>
              </li>
            </ul>
          </section>

          <section aria-labelledby="one-d" className="max-w-4xl">
            <h2 id="one-d" className={h2}>
              When you need a 1-D code instead
            </h2>
            <p className="text-text-secondary">
              When intake or exhaust wave tuning, runner lengths, acoustics or emissions matter.
              Gamma Technologies describes GT-POWER as the tool for optimizing valve and cam lift
              profiles and timing, intake and exhaust manifold designs and turbocharger selection
              <Cite ids={['gtEngine']} />; WAVE covers engine performance, combustion and emissions,
              and acoustics
              <Cite ids={['wave']} />. Neither lists a price. On an enthusiast budget, Dynomation-6
              and DynoSim6 model intake and exhaust pressure waves too
              <Cite ids={['dynomation6', 'dynoSim6']} />.
            </p>
          </section>

          <section aria-labelledby="sources">
            <h2 id="sources" className={h2}>
              Sources
            </h2>
            <p className="text-text-secondary mb-4">
              Last reviewed {CHECKED}. PISTON facts come from the {release.version} release.
            </p>
            <SourceList order={ORDER} />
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
