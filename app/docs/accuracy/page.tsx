import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Button from '@/components/Button'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import facts from '@/lib/accuracy.generated.json'
import engineFacts from '@/lib/engines.generated.json'
import {
  accuracy,
  accuracyCredit,
  accuracyCsvUrl,
  accuracyParagraph,
  definition,
  release,
} from '@/lib/release'
import { pageMetadata } from '@/lib/seo'
import { kW, Nm } from '@/lib/units'
import { accuracyPage, breadcrumbs, pageGraph } from '@/lib/structuredData'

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
const isMiss = (e: Engine): boolean => Math.abs(e.hpError) > accuracy.powerMape
const misses = facts.perEngine
  .filter(isMiss)
  .sort((a, b) => Math.abs(b.hpError) - Math.abs(a.hpError))

/** Each table row's config file and reference source, from the release package (by engine name) */
const configOf = new Map(engineFacts.map((c) => [c.engine, c]))
const windowsPath = (p: string): string => p.replace(/\//g, '\\')
const rpm = (n: number): string => `${n.toLocaleString('en-US')} rpm`
const litres = (c: (typeof engineFacts)[number]): string =>
  ((c.cylinders * Math.PI * c.boreMm ** 2 * c.strokeMm) / 4e6).toFixed(2)
// The table's sweep conditions as simulate options, so one command reruns one row
const conditions = [
  `--rpm-start ${method.sweepFromRpm}`,
  `--ambient-pressure ${Math.round(method.pressureKpa * 1000)}`,
  `--ambient-temp ${(method.temperatureC + 273.15).toFixed(2)}`,
  `--humidity ${method.humidityPct / 100}`,
  `--correction ${method.correction.replace(/ /g, '_')}`,
].join(' ')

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

  return (
    <>
      <StructuredData data={pageGraph('/docs/accuracy/', accuracyPage)} />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        <article className="container-custom py-20 md:py-32 max-w-5xl space-y-16">
          <header>
            <Breadcrumb items={breadcrumbs('/docs/accuracy/')} className="mb-8" />
            <h1 className="font-mono text-4xl md:text-6xl font-bold mb-10">
              How accurate is the PISTON engine simulator?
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
                        <a href={`#engine-${configOf.get(e.engine)?.slug}`} className={link}>
                          {e.engine}
                        </a>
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
                Units: hp and lb-ft, as the references publish them. Each engine below also gives kW
                and N·m (1 hp = 0.7457 kW, 1 lb-ft = 1.3558 N·m, rounded to whole units).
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
            <h2 id="engines" className={h2}>
              Engine by engine
            </h2>
            <div className={`${prose} space-y-4 mb-8`}>
              <p>
                Each engine as the download describes it: the geometry and cam timing of its
                configuration file, its reference figure and where that comes from (
                <code className={code}>data\validation\fleet_reference.csv</code>), and the peaks
                PISTON {facts.version} simulated. The command under each one reruns it; see{' '}
                <a href="#reproduce" className={link}>
                  check one engine yourself
                </a>
                .
              </p>
              <p className="text-sm">
                Engine names only identify what is modelled. PISTON is not affiliated with,
                sponsored or endorsed by any of these engines&apos; makers, and all trademarks
                belong to their owners (
                <Link href="/trademarks/" className={link}>
                  trademarks
                </Link>
                ).
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {facts.perEngine.map((e) => {
                const c = configOf.get(e.engine)
                if (!c) throw new Error(`no config facts for ${e.engine}`)
                return (
                  <article
                    key={e.engine}
                    id={`engine-${c.slug}`}
                    className="border-2 border-dashed border-border p-5 scroll-mt-24 min-w-0"
                  >
                    <h3 className="font-mono text-lg font-bold mb-3">{e.engine}</h3>
                    {isMiss(e) && (
                      <p className="mb-3 text-sm border-l-4 border-accent-primary pl-3">
                        <strong className="text-white">A miss:</strong> simulated peak power is{' '}
                        {Math.abs(e.hpError)}% {e.hpError < 0 ? 'under' : 'over'} the reference,
                        more than the {accuracy.powerMape}% average (
                        <a href="#known-misses" className={link}>
                          known misses
                        </a>
                        ).
                      </p>
                    )}
                    <dl className="text-sm space-y-2 text-text-secondary">
                      <div>
                        <dt className="inline text-white">Config: </dt>
                        <dd className="inline">
                          <code className={code}>{windowsPath(c.config)}</code>
                        </dd>
                      </div>
                      <div>
                        <dt className="inline text-white">Geometry: </dt>
                        <dd className="inline">
                          {c.cylinders} cylinders, {c.boreMm} mm bore, {c.strokeMm} mm stroke,{' '}
                          {litres(c)} L, {c.compressionRatio}:1 compression
                        </dd>
                      </div>
                      {c.cam && (
                        <div>
                          <dt className="inline text-white">Cam: </dt>
                          <dd className="inline">
                            {c.cam.intakeDurationDeg}° intake and {c.cam.exhaustDurationDeg}°
                            exhaust duration, {c.cam.lobeSeparationDeg}° lobe separation,{' '}
                            {c.cam.intakeCenterlineDeg}° intake centerline
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt className="inline text-white">Reference ({e.reference}): </dt>
                        <dd className="inline">
                          {e.realHp} hp ({kW(e.realHp)} kW) at {rpm(c.referenceHpRpm)}, {e.realTq}{' '}
                          lb-ft ({Nm(e.realTq)} N·m) at {rpm(c.referenceTqRpm)}. Source:{' '}
                          <code className={code}>{c.referenceSource}</code>, &ldquo;
                          {c.referenceNotes}&rdquo;
                        </dd>
                      </div>
                      <div>
                        <dt className="inline text-white">PISTON {facts.version}: </dt>
                        <dd className="inline">
                          {e.simHp} hp ({kW(e.simHp)} kW, {signed(e.hpError)}), {e.simTq} lb-ft (
                          {Nm(e.simTq)} N·m, {signed(e.tqError)})
                          {e.peakAtRedline && ', peak power at the redline'}
                        </dd>
                      </div>
                    </dl>
                    <pre className="mt-4 bg-background-secondary text-accent-tertiary p-3 font-mono text-xs overflow-x-auto">
                      <code>{`bin\\piston.exe simulate -c ${windowsPath(c.config)} ${conditions}`}</code>
                    </pre>
                    {c.validation && (
                      <>
                        <p className="mt-3 text-sm text-text-secondary">
                          Against the digitized chart, at that file&apos;s own conditions:
                        </p>
                        <pre className="mt-2 bg-background-secondary text-accent-tertiary p-3 font-mono text-xs overflow-x-auto">
                          <code>{`bin\\piston.exe validate-dyno --engine ${windowsPath(c.config)} --validation ${windowsPath(c.validation)}`}</code>
                        </pre>
                      </>
                    )}
                  </article>
                )
              })}
            </div>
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
                The fleet harness that produced the table is not in the download. What you can run,
                from the PISTON folder, is the command under each engine in{' '}
                <a href="#engines" className={link}>
                  engine by engine
                </a>
                : it simulates that engine&apos;s configuration file at the table&apos;s conditions.
                Compare the Corrected Peak Power and Corrected Peak Torque lines it prints with the
                table. <code className={code}>simulate</code> steps more coarsely than the
                table&apos;s {method.sweepStepRpm} rpm, so its peaks can differ by a horsepower or
                two.
              </p>
              <p>
                The {measured} measured references also have a{' '}
                <code className={code}>validate-dyno</code> command, which checks the configuration
                against the maker&apos;s digitized chart point by point. It runs at the chart&apos;s
                own conditions, so its figures will not match the table&apos;s row.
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
