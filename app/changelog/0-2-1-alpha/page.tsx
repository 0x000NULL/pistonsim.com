import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Button from '@/components/Button'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { accuracyParagraph, definition, release } from '@/lib/release'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbs, pageGraph } from '@/lib/structuredData'

const PATH = '/changelog/0-2-1-alpha/'
// shortcut: these notes read the current release from lib/release.ts, so the build stops once it
// moves on; copy 0.2.1-alpha's values in here then, the way 0.1.0-alpha's page has them
if (release.version !== '0.2.1-alpha')
  throw new Error(`${PATH} describes 0.2.1-alpha, but lib/release.ts is now ${release.version}`)

const released = new Date(`${release.date}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

// Peak power from `piston report` with each release's own package and bundled engine files
const peaks = [
  ['GM LS3', '383.4', '405.5'],
  ['Ford Coyote 5.0', '463.2', '444.1'],
  ['Honda B18C Type R', '270.1', '201.7'],
  ['Toyota 2JZ-GTE', '346.1', '261.5'],
  ['Ford Flathead 239', '85.1', '137.9'],
]

export const metadata: Metadata = pageMetadata(
  `PISTON ${release.version} Release Notes (${released})`,
  `What changed in PISTON ${release.version}, the first signed public release of the engine simulator for Windows, and why its power figures differ from 0.1.0-alpha.`
)

const h2 = 'font-mono text-2xl md:text-3xl font-bold mb-6'
const prose = 'text-text-secondary leading-relaxed'
const list = `${prose} list-disc pl-6 space-y-3`
const code = 'text-accent-tertiary'
const link = 'text-accent-primary hover:text-accent-tertiary underline'

export default function ReleaseNotesPage(): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph(PATH)} />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        <article
          id={`v${release.version}`}
          className="container-custom py-20 md:py-32 max-w-4xl space-y-12"
        >
          <header>
            <Breadcrumb items={breadcrumbs(PATH)} className="mb-8" />
            <h1 className="font-mono text-4xl md:text-6xl font-bold mb-6">
              PISTON engine simulator {release.version} release notes
            </h1>
            <p className={prose}>
              Released <time dateTime={release.date}>{released}</time>, for 64-bit Windows.{' '}
              <Link href="/changelog/" className={link}>
                All releases
              </Link>
            </p>
            <p className={`${prose} mt-4`}>
              0.2.0-alpha was never offered for download here. {release.version} is the same program
              with two of the packaged documents corrected.
            </p>
          </header>

          <section>
            <h2 className={h2}>What it means for your numbers</h2>
            <div className={`${prose} space-y-4`}>
              <p>
                Most engines give different torque and power than in 0.1.0-alpha, and some change a
                lot. Run your engines again before you compare a new result with an old one. In the
                HTML report, these bundled engines changed like this:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b-2 border-border text-white">
                      <th scope="col" className="py-2 pr-4">
                        Engine
                      </th>
                      <th scope="col" className="py-2 pr-4">
                        Peak power in 0.1.0-alpha
                      </th>
                      <th scope="col" className="py-2">
                        Peak power in {release.version}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {peaks.map(([engine, before, after]) => (
                      <tr key={engine} className="border-b border-border">
                        <th scope="row" className="py-2 pr-4 font-normal">
                          {engine}
                        </th>
                        <td className="py-2 pr-4">{before} hp</td>
                        <td className="py-2">{after} hp</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>{accuracyParagraph}</p>
              <p>
                Boosted and diesel results are still not validated, so use those to see trends only.
                A simulation can also take longer than in 0.1.0-alpha. Every engine and its error is
                on{' '}
                <Link href="/docs/accuracy/" className={link}>
                  the accuracy page
                </Link>
                .
              </p>
            </div>
          </section>

          <section>
            <h2 className={h2}>Added</h2>
            <ul className={list}>
              <li>
                The release is signed: both programs, the runtime DLLs, the installer and the
                uninstaller. The signature names Ethan Aldrich; the publisher is Fimil, Inc.
              </li>
              <li>
                Every dyno pull records air-fuel ratio, manifold pressure, exhaust temperature, fuel
                flow and BSFC at each point. They are in the CSV and JSON exports and in the
                report's curve table, and the AFR, MAP and EGT gauges are back on the GUI dashboard.
              </li>
              <li>
                An engine file can carry its turbo's compressor map (
                <code className={code}>forced_induction.turbo.compressor_map_data</code>) and say
                where the map comes from. The BorgWarner EFR 6758 in the parts catalogue has the map
                from BorgWarner's data sheet.
              </li>
              <li>
                <code className={code}>piston parts apply --sc-bypass-psi</code> sets a boost limit
                for a supercharger, and the GUI's apply dialog has fields for the drive ratio and
                that limit.
              </li>
              <li>
                Both programs show their version, product and publisher in Windows, and have an
                icon.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>Changed</h2>
            <ul className={list}>
              <li>
                The cycle uses the real composition of the fuel-air charge and its combustion
                products. It used to treat them as air, which gave too much work for each unit of
                fuel.
              </li>
              <li>
                Friction comes from published correlations for each class of gasoline engine,
                without a multiplier per engine. Diesels keep the earlier friction figures.
              </li>
              <li>
                Pumping loss comes from a published model that depends on piston speed, valve size
                and manifold pressure. Large engines lose less at high speed than before, small
                high-revving engines more.
              </li>
              <li>
                Hot gas left from the last cycle now warms the fresh charge before compression.
              </li>
              <li>
                Spark timing reaches the combustion model. PISTON searches for the timing with the
                most brake torque, and retards it for knock only up to a published limit. Fuel
                octane changes the result at more points.
              </li>
              <li>
                Engines with more than two valves per cylinder no longer get an extra, uncited
                breathing bonus.
              </li>
              <li>
                Variable cam timing moves the intake cam the right way, and VTEC engines use each
                cam's own timing and overlap.
              </li>
              <li>
                Turbo speed comes from the balance of turbine and compressor work, so hotter exhaust
                gives more boost, not less.
              </li>
              <li>
                A roots or twin-screw blower's boost follows its pulley at full throttle, without
                the old 60 kPa cap. The LT4 uses Eaton's published rating and GM's drive ratio.
              </li>
              <li>
                A centrifugal supercharger is refused, because PISTON has no compressor map for one.
              </li>
              <li>
                Six turbocharged engines (N54, K20C1, EJ257, FA20DIT, 2JZ-GTE and RB26DETT) no
                longer name a compressor map, because those maps had no source for these turbos.
              </li>
              <li>
                Engine files are read strictly. A value of the wrong type, or text after the end of
                the JSON, is an error. Pressure, temperature, humidity and altitude must be in
                range, and negative altitudes work.
              </li>
              <li>
                <code className={code}>piston validate-dyno</code> applies the correction standard
                each dataset names, except JIS D 1001.
              </li>
              <li>
                The optional oil-temperature friction model uses twelve measured oils, so the names
                in <code className={code}>oil_grade</code> changed, for example{' '}
                <code className={code}>15W-40A</code>.
              </li>
              <li>
                The licence now says you may publish benchmarks, comparisons, reviews, screenshots
                and videos of PISTON and your results.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>Removed</h2>
            <ul className={list}>
              <li>
                The exhaust tuning option (<code className={code}>exhaust.use_exhaust_tuning</code>{' '}
                and the <code className={code}>exhaust.muffler_*</code> keys). It gave the same back
                pressure for any pipe. An engine file with these keys no longer loads, so delete
                them from yours.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>Fixed</h2>
            <ul className={list}>
              <li>
                An inertia pull of the Honda K20C1 no longer hangs, and a pull that stops early says
                why.
              </li>
              <li>
                Boost no longer swings up and down during an inertia pull of a turbocharged engine.
              </li>
              <li>A compressor map is read correctly between its speed lines.</li>
              <li>
                The Nissan KR20DDET runs the compression ratio its strategy asks for. It ran near
                14:1 at full boost, where it should run 8:1.
              </li>
              <li>
                A turbo applied from the parts catalogue makes boost. Its turbine was a hundred
                times too large.
              </li>
              <li>A turbocharged engine has an intercooler only if its file declares one.</li>
              <li>
                Diesels no longer show knock warnings, which only make sense for gasoline engines.
              </li>
              <li>A failed save no longer leaves an empty or broken engine file.</li>
              <li>
                <code className={code}>piston optimize --vary environment.*</code> changes the
                simulated conditions. Every combination used to run at the same ones.
              </li>
              <li>
                <code className={code}>piston validate-dyno --batch</code> finds the engine files
                from any folder.
              </li>
              <li>
                The GUI saves its window layout in <code className={code}>%APPDATA%\PISTON</code>,
                not in the folder you start it from.
              </li>
              <li>
                The Honda K20A Type R revs to Honda's stated 8,400 rpm, and its accuracy reference
                is Honda's own power curve.
              </li>
              <li>
                Parts catalogue: parts are listed under the company that makes them, small-block
                Chevy blocks and heads have the right bore spacing, and the 340 LA block has the
                right bore.
              </li>
              <li>
                The download no longer carries developer files that PISTON does not need to run.
              </li>
            </ul>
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
