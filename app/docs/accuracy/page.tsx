import type { Metadata } from 'next'
import Button from '@/components/Button'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import facts from '@/lib/accuracy.generated.json'
import {
  accuracy,
  accuracyCredit,
  accuracyCsvUrl,
  accuracyParagraph,
  definition,
  release,
} from '@/lib/release'
import { pageMetadata } from '@/lib/seo'
import { getAccuracyDatasetSchema } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'How Accurate Is PISTON? Measured vs. Published Engine Data',
  `PISTON ${release.version} vs. reference figures for ${accuracy.engines} engines: peak power off by ${accuracy.powerMape}% on average, torque by ${accuracy.torqueMape}%. Every engine, the misses, the method and a CSV.`
)

type Engine = (typeof facts.perEngine)[number]

const { method } = facts
const signed = (v: number): string => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`

// The shipped report's population labels, spelled out; a label not listed here shows as written
const POPULATIONS: Record<string, string> = {
  all: 'All engines',
  'NA only': 'Naturally aspirated',
  'measured-curve refs': 'Measured-curve references',
  'published-peak refs': 'Published-peak references',
}
function population(label: string): string {
  const m = label.match(/^(.*?),?\s+(\d+)$/)
  return m ? `${POPULATIONS[m[1]] ?? m[1]} (${m[2]})` : label
}

// Known misses: the engines whose peak power is further off than the fleet average
const misses = facts.perEngine
  .filter((e) => Math.abs(e.hpError) > accuracy.powerMape)
  .sort((a, b) => Math.abs(b.hpError) - Math.abs(a.hpError))

/** Why an engine missed, from what the shipped report and docs record about it */
function cause(e: Engine): string {
  return [
    e.peakAtRedline
      ? 'Its simulated power was still climbing at the redline: the model has no valve float or other valvetrain limit to end the curve.'
      : 'Its simulated peak falls below the redline, and the release documents no cause specific to this engine.',
    e.reference === 'measured' &&
      'Its reference is a digitized dyno chart of a real engine, so this miss is against measured data.',
    e.reference === 'historical' && 'Its reference is a historical estimate, not a measurement.',
  ]
    .filter(Boolean)
    .join(' ')
}

const h2 = 'font-mono text-2xl md:text-3xl font-bold mb-6 scroll-mt-24'
const prose = 'text-text-secondary leading-relaxed'
const code = 'text-accent-tertiary'
const link = 'text-accent-primary hover:text-accent-tertiary underline'
const th =
  'p-3 font-mono text-xs uppercase text-text-secondary border-b-2 border-dashed border-border'
const td = 'p-3 border-b border-dashed border-border'
const num = `${td} text-right tabular-nums`

export default function AccuracyPage(): React.ReactElement {
  const measured = facts.perEngine.filter((e) => e.reference === 'measured').length
  const { engines: bundled, dieselEngines } = release.contents
  const dataset = { '@context': 'https://schema.org', ...getAccuracyDatasetSchema() }

  return (
    <>
      <script
        type="application/ld+json"
        // '<' escaped so no value can close the script element early
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        <article className="container-custom py-20 md:py-32 max-w-5xl space-y-16">
          <header>
            <h1 className="font-mono text-4xl md:text-6xl font-bold mb-10">
              How accurate is PISTON?
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-4">
              {accuracyParagraph}
            </p>
            <p className="text-sm text-text-secondary">
              PISTON {facts.version}, report generated{' '}
              <time dateTime={facts.generated}>{facts.generated}</time>
            </p>
          </header>

          <section>
            <h2 id="fleet" className={h2}>
              Average error across the fleet
            </h2>
            <div className="overflow-x-auto" role="region" aria-labelledby="fleet" tabIndex={0}>
              <table className="w-full text-sm">
                <caption className="sr-only">Peak error by group of engines</caption>
                <thead>
                  <tr>
                    <th scope="col" className={`${th} text-left`}>
                      Engines
                    </th>
                    <th scope="col" className={`${th} text-left`}>
                      Metric
                    </th>
                    <th scope="col" className={`${th} text-right`}>
                      Peak power
                    </th>
                    <th scope="col" className={`${th} text-right`}>
                      Peak torque
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {facts.fleet.map((r) => (
                    <tr key={r.metric + r.population}>
                      <th scope="row" className={`${td} text-left font-normal`}>
                        {population(r.population)}
                      </th>
                      <td className={td}>{r.metric}</td>
                      <td className={num}>{r.power.toFixed(1)}%</td>
                      <td className={num}>
                        {r.torque === null ? 'Not reported' : `${r.torque.toFixed(1)}%`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`${prose} text-sm mt-4`}>
              MAPE is the average size of the per-engine errors. RMSE, their root mean square,
              weighs the big misses more.
            </p>
          </section>

          <section>
            <h2 id="per-engine" className={h2}>
              Every engine
            </h2>
            <div
              className="overflow-x-auto"
              role="region"
              aria-labelledby="per-engine"
              tabIndex={0}
            >
              <table className="w-full text-sm">
                <caption className="sr-only">
                  Simulated and reference peak power and torque for each engine
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={`${th} text-left`}>
                      Engine
                    </th>
                    <th scope="col" className={`${th} text-left`}>
                      Aspiration
                    </th>
                    <th scope="col" className={`${th} text-left`}>
                      Reference
                    </th>
                    <th scope="col" className={`${th} text-right`}>
                      Reference hp
                    </th>
                    <th scope="col" className={`${th} text-right`}>
                      Simulated hp
                    </th>
                    <th scope="col" className={`${th} text-right`}>
                      Power error
                    </th>
                    <th scope="col" className={`${th} text-right`}>
                      Reference lb-ft
                    </th>
                    <th scope="col" className={`${th} text-right`}>
                      Simulated lb-ft
                    </th>
                    <th scope="col" className={`${th} text-right`}>
                      Torque error
                    </th>
                    <th scope="col" className={`${th} text-left`}>
                      Peak at redline
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {facts.perEngine.map((e) => (
                    <tr key={e.engine}>
                      <th scope="row" className={`${td} text-left font-normal`}>
                        {e.engine}
                      </th>
                      <td className={td}>{e.aspiration}</td>
                      <td className={td}>{e.reference}</td>
                      <td className={num}>{e.realHp}</td>
                      <td className={num}>{e.simHp}</td>
                      <td className={num}>{signed(e.hpError)}</td>
                      <td className={num}>{e.realTq}</td>
                      <td className={num}>{e.simTq}</td>
                      <td className={num}>{signed(e.tqError)}</td>
                      <td className={td}>{e.peakAtRedline ? 'Yes' : 'No'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className={`${prose} text-sm mt-4 space-y-2`}>
              <li>Aspiration: NA is naturally aspirated, SC supercharged, turbo turbocharged.</li>
              <li>
                Reference: measured is a dyno chart of a real engine, digitized from a published
                image; published is the manufacturer&apos;s rated peak; historical is a historical
                estimate.
              </li>
              <li>
                Error: the simulated peak minus the reference peak, as a percentage of the
                reference. A plus sign means PISTON is above the reference.
              </li>
              <li>
                Peak at redline: the simulated peak power landed on the last point swept, the
                engine&apos;s redline. The curve was still rising, so the peak is set by the rev
                limit and its rpm carries no information.
              </li>
            </ul>
          </section>

          <section>
            <h2 id="scope" className={h2}>
              What it measures, and what it doesn&apos;t
            </h2>
            <ul className={`${prose} list-disc pl-6 space-y-3`}>
              <li>
                <strong className="text-white">Peak values only.</strong> Simulated peak power and
                torque are compared with the reference peaks. Curve shape is not checked at all.
              </li>
              <li>
                <strong className="text-white">Wide-open throttle only.</strong> Every point runs at
                full throttle. Release {release.version} models part throttle, but nothing on that
                path is measured against anything.
              </li>
              <li>
                <strong className="text-white">Two kinds of reference.</strong> {measured} engines
                are compared with a digitized dyno chart of a real engine; the other{' '}
                {facts.engines - measured} with a manufacturer rating or a historical estimate. The
                source of every reference figure is listed in{' '}
                <code className={code}>data\validation\fleet_reference.csv</code> in the download.
              </li>
              <li>
                <strong className="text-white">Not a blind test.</strong> Every reference figure was
                public, so the model&apos;s authors could in principle have seen it. A blind test is
                what the predict-then-dyno protocol below is for.
              </li>
              <li>
                <strong className="text-white">The shipped engine files, unchanged.</strong> The
                table measures what the configurations in <code className={code}>data\engines</code>{' '}
                produce, with no overrides. It covers {facts.engines} of the {bundled} engine
                configurations in the download; the other {bundled - facts.engines}, including all{' '}
                {dieselEngines} diesels, are not in it.
              </li>
              <li>
                <strong className="text-white">Nothing is certified</strong>, by SAE or anyone else.
              </li>
            </ul>
          </section>

          <section>
            <h2 id="method" className={h2}>
              Method
            </h2>
            <div className={`${prose} space-y-4`}>
              <p>
                Each engine runs through PISTON&apos;s detailed cycle model (Wiebe combustion,
                Woschni heat transfer, integrated volumetric efficiency) at wide-open throttle. The
                sweep runs from {method.sweepFromRpm.toLocaleString('en-US')} rpm to that
                engine&apos;s own redline in {method.sweepStepRpm} rpm steps, at{' '}
                {method.pressureKpa} kPa, {method.temperatureC} °C and {method.humidityPct}%
                relative humidity.
              </p>
              <p>
                Power and torque are corrected to {method.correction} (factor{' '}
                {method.correctionFactor}), the same basis as the published references. The highest
                power and torque in a sweep are its peaks.
              </p>
            </div>
          </section>

          <section>
            <h2 id="known-misses" className={h2}>
              Known misses
            </h2>
            <p className={`${prose} mb-6`}>
              {misses.length} engines miss peak power by more than the {accuracy.powerMape}% fleet
              average:
            </p>
            <ul className={`${prose} space-y-4 mb-6`}>
              {misses.map((e) => (
                <li key={e.engine} className="border-l-4 border-accent-primary pl-4">
                  <strong className="text-white">{e.engine}</strong>: power {signed(e.hpError)},
                  torque {signed(e.tqError)}. {cause(e)}
                </li>
              ))}
            </ul>
            <p className={prose}>
              Some limits apply to every engine. Breathing (volumetric efficiency) comes from a
              calibrated correlation, not gas dynamics, and it drives every number. Gas exchange is
              not simulated: there is no valve flow, blowdown or ram effect. Valve lift is
              synthesised from valve size in every shipped engine. The full list is{' '}
              <code className={code}>docs\physics\limitations.md</code> in the download.
            </p>
          </section>

          <section>
            <h2 id="reproduce" className={h2}>
              Check one engine yourself
            </h2>
            <div className={`${prose} space-y-4`}>
              <p>
                The fleet harness that produced the table is not in the download. What you can run
                is one engine against the reference the table uses for it. From the PISTON folder:
              </p>
              <pre className="bg-background-secondary text-accent-tertiary p-4 font-mono text-sm overflow-x-auto">
                <code>
                  bin\piston.exe validate-dyno --engine data\engines\ls3_stock.json --validation
                  data\validation\naturally_aspirated\ls3_stock_measured_published.json
                </code>
              </pre>
              <p>
                This checks the LS3 against the digitized GM dyno chart. It is a separate run from
                the fleet sweep, so its figures will not match the table&apos;s row exactly.
              </p>
            </div>
          </section>

          <section>
            <h2 id="predict-then-dyno" className={h2}>
              Predict-then-dyno: the blind test
            </h2>
            <div className={`${prose} space-y-4`}>
              <p>
                The release ships a protocol for blind tests,{' '}
                <code className={code}>docs\validation\PREDICT_THEN_DYNO_PROTOCOL.md</code>. A
                result counts only when all five of its conditions hold:
              </p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>A real engine on a real dyno, not another simulator or a brochure figure.</li>
                <li>
                  The prediction is locked before the pull, by committing it or publishing its
                  SHA-256 hash, and is never edited afterwards.
                </li>
                <li>
                  The exact engine configuration used is kept, with the source of each number
                  labelled: measured, build sheet or published spec.
                </li>
                <li>
                  The dyno type, correction standard, ambient conditions, fuel and operator are
                  recorded.
                </li>
                <li>
                  Both sides use the same metric and the same correction standard (SAE J1349 by
                  default). A chassis-dyno figure needs a stated drivetrain-loss assumption before
                  it can be compared with PISTON&apos;s crank figure.
                </li>
              </ol>
              <p>
                The protocol reports the result whichever way it comes out. The {facts.version}{' '}
                report includes no such point yet.
              </p>
              <p>
                Run an engine or chassis dyno and want to put a PISTON prediction to the test before
                your next pull? Email{' '}
                <a href="mailto:support@pistonsim.com?subject=Predict-then-dyno" className={link}>
                  support@pistonsim.com
                </a>
                .
              </p>
            </div>
          </section>

          <section>
            <h2 id="data" className={h2}>
              Download the data
            </h2>
            <div className={`${prose} space-y-4`}>
              <p>
                <a href={accuracyCsvUrl} download className={link}>
                  The per-engine table as CSV
                </a>{' '}
                ({facts.perEngine.length} engines). Columns: engine, aspiration, reference_type,
                reference_hp, simulated_hp, hp_error_pct, reference_lbft, simulated_lbft,
                tq_error_pct, peak_at_redline.
              </p>
              <p>
                The data is licensed under{' '}
                <a href="https://creativecommons.org/licenses/by/4.0/" className={link}>
                  CC BY 4.0
                </a>
                ; credit it as &ldquo;{accuracyCredit}&rdquo;
              </p>
              <p>
                The error columns are copied from the shipped report. Recomputing them from the
                rounded hp and lb-ft columns can differ by a few tenths of a point.
              </p>
            </div>
          </section>

          <footer className="border-t-2 border-dashed border-border pt-12">
            <p className={`${prose} mb-8`}>{definition}</p>
            <Button href="/download/" size="lg">
              Download for Windows (free)
            </Button>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  )
}
