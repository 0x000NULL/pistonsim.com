import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Button from '@/components/Button'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { definition } from '@/lib/release'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbs, pageGraph } from '@/lib/structuredData'

const PATH = '/changelog/0-1-0-alpha/'
// Fixed values: lib/release.ts describes the current release, this page describes 0.1.0-alpha
const release = { version: '0.1.0-alpha', date: '2026-09-23' }
const accuracyParagraph =
  "For release 0.1.0-alpha, PISTON's simulated peak power differs from the reference figure by 9.8% on average across 22 engines, and peak torque by 8.7%. Individual engines range from 16% under to 36% over. The comparison covers peak values at wide-open throttle only. Two references are GM dyno charts (LS3 and LT4) digitized from published images; the other 20 are manufacturer ratings or historical estimates. Curve shape and part throttle are not validated, and nothing is certified."

const released = new Date(`${release.date}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export const metadata: Metadata = pageMetadata(
  `PISTON ${release.version} Release Notes (${released})`,
  `What PISTON ${release.version}, the first public release of the engine simulator for 64-bit Windows, means for your numbers, and what it added, changed and fixed.`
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
          </header>

          <section>
            <h2 className={h2}>What it means for your numbers</h2>
            <div className={`${prose} space-y-4`}>
              <p>
                PISTON {release.version} is the first public release, so there are no earlier public
                numbers to compare yours with. Every figure it gives comes from one simulation path,
                the detailed cycle, in the command-line tool and the GUI alike, and a sweep ends at
                the engine's own redline unless you pass <code className={code}>--rpm-end</code>.
              </p>
              <p>{accuracyParagraph}</p>
              <p>
                So use PISTON to compare builds and see trends, and confirm the numbers that matter
                on a real dynamometer. The turbocharger and supercharger models are partial and
                unvalidated, and diesel results are labelled indicative only.
              </p>
              <p>
                If you write your own engine files, this release is strict about them: a key PISTON
                does not recognise stops the file from loading and names the key, and displacement
                always comes from bore, stroke and cylinder count. Fuel octane changes the result
                through the knock model.
              </p>
            </div>
          </section>

          <section>
            <h2 className={h2}>Added</h2>
            <ul className={list}>
              <li>
                A Windows desktop GUI (piston-gui.exe) and a command-line tool (piston.exe). The
                package includes the user guide and the physics and validation documentation, and
                Help &gt; Documentation opens them.
              </li>
              <li>
                An end-user licence (EULA.md) in every package: free to use for any purpose,
                including commercially. It does not allow redistribution, modification or reverse
                engineering.
              </li>
              <li>
                <code className={code}>piston report</code> writes a self-contained, printable
                one-page HTML report: the engine, the conditions, peak power and torque, a power and
                torque chart, the full curve table, and the accuracy and limitations notes.
              </li>
              <li>
                <code className={code}>piston optimize</code> sweeps configuration keys across a
                grid (<code className={code}>--vary key=v1,v2,...</code>), simulates every
                combination and ranks them by peak power, peak torque, average power or power at a
                chosen rpm.
              </li>
              <li>
                <code className={code}>piston wizard</code> builds an engine configuration from a
                bundled engine of the class you pick, and writes it only if it validates and
                simulates.
              </li>
              <li>
                <code className={code}>piston export</code> converts a run's results between CSV and
                JSON.
              </li>
              <li>
                <code className={code}>piston parts</code> lists, searches, shows and checks the
                compatibility of catalogued parts, and{' '}
                <code className={code}>piston parts apply</code> writes them into an engine
                configuration, listing every change (<code className={code}>--dry-run</code>{' '}
                previews). The package ships the seeded parts database, superchargers included.
              </li>
              <li>
                <code className={code}>piston validate-dyno</code> compares a simulation with a
                stored dyno reference; <code className={code}>--history</code> lists saved reports,
                and <code className={code}>--regression</code> exits non-zero when a result gets
                worse than a threshold.
              </li>
              <li>
                <code className={code}>piston simulate --output</code> writes the swept curve to a
                CSV file, and <code className={code}>piston run</code> takes the inertia dyno's drum
                mass and radius.
              </li>
              <li>
                GUI: File &gt; Load Example opens one of five example engines: the Chevrolet LS3 and
                Small Block 350, Honda K20A Type R, Toyota 2JZ-GTE and VW/Audi 1.8T.
              </li>
              <li>
                GUI: the engine panel edits cam timing, idle and redline, the fuel and a boosted
                engine's boost settings, with Save As; a rejected edit reverts and says why.
              </li>
              <li>
                GUI: parts favourites and saved builds, side-by-side comparison of two or three
                parts, filters by manufacturer, price and specification, Apply to Config with a
                preview of every change, and Tools &gt; Compatibility Report.
              </li>
              <li>
                GUI: a High Contrast theme, a font-size control and an accessibility preset;
                appearance settings persist between launches.
              </li>
              <li>
                Engine configurations can carry measured valve lift, cam lobe profiles and
                flow-bench curves; files without them give the same results as before.
              </li>
              <li>
                Digitized published dyno curves can serve as accuracy references: the GM LS3 and LT4
                crate-engine dyno charts and Honda's F20C diagram are included, and the accuracy
                report shows measured-curve and published-peak results separately.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>Changed</h2>
            <ul className={list}>
              <li>
                A sweep ends at the engine's own redline by default instead of a fixed 7,000 rpm, in{' '}
                <code className={code}>run</code>, <code className={code}>simulate</code>,{' '}
                <code className={code}>report</code>, <code className={code}>optimize</code> and the
                GUI. Pass <code className={code}>--rpm-end</code> for another end point.
              </li>
              <li>
                The detailed cycle is the one simulation path in the command-line tool, the GUI and
                validation.
              </li>
              <li>
                SAE J1349 correction uses the standard's full formula, not only the air-density
                ratio.
              </li>
              <li>
                Volumetric efficiency enters the cycle when the intake valve closes, so trapped
                mass, fuel, peak pressure and temperature, and the knock check all use the charge
                the engine actually traps.
              </li>
              <li>An inlet-Mach breathing limit makes power roll off where the intake chokes.</li>
              <li>
                Turbochargers and superchargers size their airflow from the engine's simulated
                volumetric efficiency rather than a fixed value; an{' '}
                <code className={code}>ecu.boost</code> target map, when a configuration has one,
                sets the boost.
              </li>
              <li>
                Manifold pressure falls with load, so part throttle is modelled (unvalidated);
                wide-open-throttle results are unchanged by it.
              </li>
              <li>
                The exhaust stroke carries the gas temperature after blowdown rather than a fixed
                offset above ambient.
              </li>
              <li>
                <code className={code}>mechanical.fmep_coefficient</code> and{' '}
                <code className={code}>geometry.pin_offset_mm</code> take effect (both were
                ignored), <code className={code}>ecu.ve_1d_blend</code> applies to every
                configuration that sets it, and engine files state{' '}
                <code className={code}>geometry.layout</code> instead of having it guessed from the
                engine's name.
              </li>
              <li>
                GUI: the engine-configuration panel edits the loaded configuration and validates
                each edit, the dashboard shows live rpm, power and torque during a run, and the
                theme, UI scale and font size chosen in Settings take effect and are kept for the
                next launch.
              </li>
              <li>
                Runs are quiet by default (set <code className={code}>PISTON_LOG_LEVEL=debug</code>{' '}
                to see setup diagnostics), and a run whose physics falls back to a simpler path
                warns you.
              </li>
              <li>
                Controls that did nothing are gone: the Dyno Control panel, Help &gt; Check for
                Updates, the dashboard gauges with no data behind them, and the engine panel's
                estimated power, torque and air-fuel readouts.
              </li>
              <li>The version is 0.1.0-alpha; earlier builds called themselves 1.0.0.</li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>Fixed</h2>
            <ul className={list}>
              <li>
                The brake dyno works. Its speed controller pushed the wrong way, so it never loaded
                the engine. The GUI's Run Simulation dialog offers it with all five correction
                standards (SAE J1349, DIN 70020, JIS B 8002, ECE R85, ISO 1585) or none (STD), and
                limits the rpm range to the loaded engine's redline.
              </li>
              <li>
                <code className={code}>piston report --correction</code> applies the chosen standard
                to every number and states the conditions it used; an unknown standard name is an
                error in <code className={code}>report</code> and{' '}
                <code className={code}>simulate</code>.
              </li>
              <li>
                <code className={code}>piston simulate --mode time</code> runs an inertia-dyno pull;{' '}
                <code className={code}>static</code> stays the default.
              </li>
              <li>
                <code className={code}>piston run -f both</code> always writes a CSV file and a JSON
                file, and fails if either write fails.
              </li>
              <li>
                Fuel octane changes the result; three defects in the knock model had made it inert.
                &ldquo;93 octane&rdquo; runs at the RON its fuel definition gives, 97.
              </li>
              <li>
                An engine file with a key PISTON does not recognise fails to load, naming the key
                and suggesting the one you meant; such keys used to be ignored.
              </li>
              <li>
                Displacement is always computed from bore, stroke and cylinder count; a stated
                displacement that disagrees with the geometry fails validation instead of overriding
                it.
              </li>
              <li>
                The BMW N47, Cummins 6BT, VW 1.9 TDI and Nissan KR20DDET simulate with their
                turbochargers (they ran naturally aspirated), and diesel ignition delay follows the
                published Hardenberg-Hase correlation. Diesel results are labelled indicative only
                in <code className={code}>run</code>, <code className={code}>simulate</code>,{' '}
                <code className={code}>report</code> and <code className={code}>optimize</code>, in
                exported files and in the GUI.
              </li>
              <li>
                The three Honda VTEC engines simulate their documented valvetrain, and engines with
                switching cams no longer count the high cam's breathing twice.
              </li>
              <li>The 1D intake model simulates one intake event per cycle, not two.</li>
              <li>
                <code className={code}>piston validate-dyno</code> reports the real accuracy grade
                (it printed a failure on every run), and <code className={code}>--batch</code>{' '}
                reports the datasets it cannot run, with the reason, instead of counting them as
                failures.
              </li>
              <li>
                <code className={code}>piston optimize --vary</code> rejects a key the simulation
                does not read and suggests the one you meant, and numbers typed into{' '}
                <code className={code}>piston wizard</code> or read by{' '}
                <code className={code}>piston export</code> are no longer misread under a
                comma-decimal locale.
              </li>
              <li>
                GUI: File &gt; New gives you an editable engine, Pause pauses the run, exports ask
                where to save, a failed run shows its error, File &gt; Export Results writes a file,
                Open, Recent and Load Example ask before discarding unsaved changes, and Help &gt;
                About stays open and shows the real version.
              </li>
              <li>
                The parts catalogue loads (its queries had failed silently), search filters work
                across every part type, fuel rows match the simulator's fuels, wrong camshaft lift
                units, rod ratios and turbocharger entries are corrected, and cylinder-head flow
                curves with impossible values are removed.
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
