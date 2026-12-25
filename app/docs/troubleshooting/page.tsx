import Link from 'next/link'
import DocArticle, { docMetadata } from '@/components/DocArticle'
import { accuracyParagraph, release } from '@/lib/release'

const PATH = '/docs/troubleshooting/'
export const metadata = docMetadata(PATH)

const linkClass = 'text-accent-primary hover:text-accent-tertiary underline'
const codeClass = 'text-accent-tertiary'
const cmdClass =
  'block bg-black text-accent-tertiary p-3 font-mono text-sm overflow-x-auto whitespace-pre'
const BUG_REPORT_URL = 'https://github.com/pistonsim/piston/issues/new?template=bug_report.md'

/** Bug-report instructions; follows "If …, " in two articles */
const reportBug = (
  <>
    report it{' '}
    <a href={BUG_REPORT_URL} className={linkClass}>
      on GitHub
    </a>{' '}
    or email{' '}
    <a href="mailto:support@pistonsim.com" className={linkClass}>
      support@pistonsim.com
    </a>{' '}
    with the output of <code className={codeClass}>bin\piston.exe version</code>, what you ran and
    what happened.
  </>
)

interface HelpArticle {
  id: string
  title: string
  problem: string
  solution: React.ReactNode
}

// Written for the Windows release; the shipped troubleshooting.md follows them on the page
const articles: HelpArticle[] = [
  {
    id: 'install-windows-smartscreen',
    title: 'Windows SmartScreen Warning',
    problem:
      'Windows shows "Windows protected your PC" when you run the PISTON installer or program',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">
          PISTON is signed, but Windows can still warn about a release that few people have
          downloaded yet. See the{' '}
          <Link href="/download/" className={linkClass}>
            download page
          </Link>
          .
        </p>
        <p className="text-text-secondary">If you choose to proceed:</p>
        <ol className="list-decimal list-inside space-y-2 text-text-secondary ml-4">
          <li>
            Check the file&apos;s signature and SHA-256 checksum as the{' '}
            <Link href="/download/#verify" className={linkClass}>
              download page
            </Link>{' '}
            shows
          </li>
          <li>Click "More info" in the SmartScreen dialog</li>
          <li>Click the "Run anyway" button that appears</li>
        </ol>
        <div className="bg-background-secondary border-l-4 border-accent-primary p-4 mt-4">
          <p className="text-sm text-text-tertiary">
            <strong>Other prompts:</strong> the installer&apos;s permission prompt names Ethan
            Aldrich as the publisher. If it says "Unknown publisher", choose No and download the
            file again. PISTON has not been tested yet on a PC with Smart App Control turned on.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'install-download-flagged',
    title: 'Browser or Antivirus Says the File Is Dangerous',
    problem: 'Your browser or antivirus blocks the PISTON download or says it is dangerous',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">
          Don&apos;t open the file. Email{' '}
          <a href="mailto:support@pistonsim.com" className={linkClass}>
            support@pistonsim.com
          </a>{' '}
          with the exact message your browser or antivirus showed.
        </p>
        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
          <li>Download PISTON only from pistonsim.com</li>
          <li>
            Check the SHA-256 checksum on the{' '}
            <Link href="/download/#verify" className={linkClass}>
              download page
            </Link>{' '}
            before you run anything
          </li>
        </ul>
        <p className="text-sm text-text-tertiary mt-4">
          PISTON makes no network connections and sends no data. See also{' '}
          <Link href="/faq/#safe-download" className={linkClass}>
            Is PISTON safe to download?
          </Link>
        </p>
      </div>
    ),
  },
  {
    id: 'usage-load-engine',
    title: 'How to Open an Engine Configuration',
    problem: 'Not sure how to open a bundled engine or your own configuration file',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">
          <strong>In the GUI:</strong> File → Load Example opens one of five example engines. File →
          Open Config... opens any engine configuration (JSON) file.
        </p>
        <p className="text-text-secondary mt-3">
          <strong>From the command line:</strong> open PowerShell in the PISTON folder (the unzipped
          folder, or <code className={codeClass}>C:\Program Files\PISTON</code>) and pass the file
          with <code className={codeClass}>-c</code>. To check a configuration without running it:
        </p>
        <code className={cmdClass}>
          bin\piston.exe validate -c data\engines\ford_coyote_50.json
        </code>
        <p className="text-text-secondary mt-3">
          Some of the bundled engines in <code className={codeClass}>data\engines\</code>:
        </p>
        <ul className="list-disc list-inside space-y-1 text-text-secondary ml-4">
          <li>
            <code className={codeClass}>ls3_stock.json</code> - GM LS3 6.2L V8
          </li>
          <li>
            <code className={codeClass}>ford_coyote_50.json</code> - Ford Coyote 5.0L V8
          </li>
          <li>
            <code className={codeClass}>honda_k20a_type_r.json</code> - Honda K20A Type R
          </li>
          <li>
            <code className={codeClass}>toyota_2jzgte.json</code> - Toyota 2JZ-GTE
          </li>
        </ul>
        <p className="text-sm text-text-tertiary mt-4">
          The <code className={codeClass}>-c</code> path is relative to the folder you run the
          command from. The file format is described in{' '}
          <Link href="/docs/engine-configuration/" className={linkClass}>
            Engine configuration
          </Link>
          . For the bundled engines, parts and fuels, see the{' '}
          <Link href="/faq/#engines-and-parts" className={linkClass}>
            FAQ
          </Link>
          .
        </p>
      </div>
    ),
  },
  {
    id: 'usage-run-simulation',
    title: 'Running Your First Simulation',
    problem: 'Engine loaded, but how do I actually run a simulation?',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">
          <strong>In the GUI:</strong> choose Simulation → Run Simulation (Ctrl+R), check the RPM
          band and conditions in the dialog, and confirm. The Results panel draws the curves when
          the run finishes.
        </p>
        <p className="text-text-secondary mt-3">
          <strong>From the command line</strong>, in PowerShell in the PISTON folder:
        </p>
        <code className={cmdClass}>
          bin\piston.exe simulate -c data\engines\ford_coyote_50.json -o $HOME\coyote.csv
        </code>
        <p className="text-text-secondary mt-3">
          This sweeps from 1000 RPM to the engine&apos;s redline, prints a line for each RPM step,
          and writes the curve to <code className={codeClass}>coyote.csv</code> in your home folder.
          The step size is fixed by the program. To choose a different band, add{' '}
          <code className={codeClass}>--rpm-start</code> and{' '}
          <code className={codeClass}>--rpm-end</code>:
        </p>
        <code className={cmdClass}>
          bin\piston.exe simulate -c data\engines\ford_coyote_50.json --rpm-start 2000 --rpm-end
          6500
        </code>
        <p className="text-text-secondary mt-3">
          An <code className={codeClass}>--rpm-end</code> above the redline gives rows past the rev
          limit that look plausible and are not. By default{' '}
          <code className={codeClass}>simulate</code> reports steady-state torque at each RPM;{' '}
          <code className={codeClass}>--mode time</code> runs an inertia-dyno pull instead.
        </p>
        <p className="text-sm text-text-tertiary mt-4">
          <code className={codeClass}>bin\piston.exe --help</code> lists every command, and{' '}
          <code className={codeClass}>bin\piston.exe --help-all</code> shows every option (also in
          the{' '}
          <Link href="/docs/cli/" className={linkClass}>
            command-line reference
          </Link>
          ). See also{' '}
          <Link href="/faq/#first-simulation" className={linkClass}>
            How do I run a first simulation?
          </Link>
        </p>
      </div>
    ),
  },
  {
    id: 'usage-view-results',
    title: 'Viewing Simulation Results',
    problem: 'Simulation completed, how do I see the results?',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">
          <code className={codeClass}>simulate</code> prints the results in the terminal:
        </p>
        <ul className="list-disc list-inside space-y-1 text-text-secondary ml-4">
          <li>Torque (N·m and lb-ft) and power (HP) at each RPM</li>
          <li>Peak power and peak torque, with the RPM of each</li>
          <li>A text chart of the power and torque curves</li>
        </ul>
        <p className="text-text-secondary mt-3">
          For a one-page HTML report with the engine specification, the simulation conditions, the
          peaks, a power and torque chart and the full curve table:
        </p>
        <code className={cmdClass}>
          bin\piston.exe report -c data\engines\ford_coyote_50.json -o $HOME\coyote.html
        </code>
        <p className="text-text-secondary mt-3">
          The report is a standalone file: open it in any web browser, or print it to PDF. In the
          GUI, the Results panel shows the torque and power curves, with peak power and peak torque
          beside the plots.
        </p>
      </div>
    ),
  },
  {
    id: 'trouble-crash-startup',
    title: "PISTON Won't Start",
    problem: "PISTON won't launch or closes immediately after opening",
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">Try these solutions in order:</p>
        <ol className="list-decimal list-inside space-y-3 text-text-secondary ml-4">
          <li>
            <strong>Check system requirements:</strong>
            <ul className="list-disc list-inside ml-6 mt-1 space-y-1 text-sm">
              <li>64-bit Windows. There are no macOS or Linux builds.</li>
              <li>
                An x86-64 CPU with SSE4.2 and POPCNT (the x86-64-v2 baseline; most CPUs from about
                2009 on)
              </li>
              <li>OpenGL 3.3 for the GUI. The command-line tool needs no GPU.</li>
            </ul>
          </li>
          <li>
            <strong>Update your graphics driver:</strong> the GUI needs OpenGL 3.3. Remote-desktop
            sessions and some virtual machines don&apos;t provide it.
          </li>
          <li>
            <strong>Try the command-line tool:</strong> from the PISTON folder, run{' '}
            <code className={codeClass}>bin\piston.exe version</code>. It works without a GPU.
          </li>
          <li>
            <strong>Keep the folder as it was unzipped:</strong> the programs in{' '}
            <code className={codeClass}>bin\</code> need the runtime DLLs beside them and the{' '}
            <code className={codeClass}>data\</code> folder next to{' '}
            <code className={codeClass}>bin\</code>.
          </li>
          <li>
            <strong>Smart App Control:</strong> 0.1.0-alpha was unsigned, so Windows blocked it. Use
            the current release, which is signed. If Windows blocks that too, email
            support@pistonsim.com. See{' '}
            <Link href="/faq/#safe-download" className={linkClass}>
              Is PISTON safe to download?
            </Link>
          </li>
        </ol>
        <div className="bg-background-secondary border-l-4 border-accent-primary p-4 mt-4">
          <p className="text-sm text-text-tertiary">If none of these work, {reportBug}</p>
        </div>
      </div>
    ),
  },
  {
    id: 'trouble-simulation-error',
    title: 'Simulation Fails or Returns Errors',
    problem: 'A PISTON command stops with an error message',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">Common errors and fixes:</p>
        <div className="space-y-4">
          <div className="border-l-4 border-accent-primary bg-background-secondary p-3">
            <p className="font-bold mb-1">The configuration file can&apos;t be found or opened</p>
            <p className="text-sm text-text-secondary">
              The <code className={codeClass}>-c</code> path is relative to the folder you ran the
              command from. Open PowerShell in the PISTON folder, or pass the full path to the file.
            </p>
          </div>
          <div className="border-l-4 border-accent-primary bg-background-secondary p-3">
            <p className="font-bold mb-1">A JSON parse error</p>
            <p className="text-sm text-text-secondary">
              The file is not valid JSON. Look for a trailing comma after the last item, a missing
              or extra quotation mark, or a comment (JSON allows none). Compare it with a bundled
              config in <code className={codeClass}>data\engines\</code>.
            </p>
          </div>
          <div className="border-l-4 border-accent-primary bg-background-secondary p-3">
            <p className="font-bold mb-1">An error naming a key or a missing section</p>
            <p className="text-sm text-text-secondary">
              A misspelt key, or a real key in the wrong section, stops the load; the message names
              the key and, where one is close, the key you probably meant. If a section is missing,
              compare your file with the bundled config you started from.
            </p>
          </div>
          <div className="border-l-4 border-accent-primary bg-background-secondary p-3">
            <p className="font-bold mb-1">Simulation failed: …</p>
            <p className="text-sm text-text-secondary">
              The text after the colon says what went wrong. Run{' '}
              <code className={codeClass}>simulate</code> again on a narrower band (
              <code className={codeClass}>--rpm-start</code>,{' '}
              <code className={codeClass}>--rpm-end</code>) to find the RPM where it stops, and
              include that RPM and the exact line in your bug report.
            </p>
          </div>
        </div>
        <p className="text-text-secondary mt-3">
          Check a configuration before running it with{' '}
          <code className={codeClass}>bin\piston.exe validate -c &lt;file&gt; -v</code>. To see more
          detail, set <code className={codeClass}>PISTON_LOG_LEVEL</code> to{' '}
          <code className={codeClass}>debug</code> and run the command again:
        </p>
        <code className={cmdClass}>
          $env:PISTON_LOG_LEVEL = "debug"; bin\piston.exe simulate -c
          data\engines\ford_coyote_50.json
        </code>
        <p className="text-sm text-text-tertiary mt-4">If it still fails, {reportBug}</p>
      </div>
    ),
  },
  {
    id: 'accuracy-inaccurate-results',
    title: "Results Don't Match My Dyno Data",
    problem: 'Simulation results are significantly different from real dyno testing',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">Some gap is expected. Check these first:</p>
        <ol className="list-decimal list-inside space-y-3 text-text-secondary ml-4">
          <li>
            <strong>Check it is the engine you meant:</strong> the command-line tool prints the
            engine&apos;s name when it reads the file.
          </li>
          <li>
            <strong>Check the configuration against the real engine:</strong>
            <ul className="list-disc list-inside ml-6 mt-1 space-y-1 text-sm">
              <li>Bore and stroke in mm, intake pressure in kPa, heating value in J/kg</li>
              <li>
                Compression ratio, cam timing and valve sizes as built (cam durations are total
                valve-open duration)
              </li>
              <li>No key lost from a copied file: compare it with the config you started from</li>
            </ul>
          </li>
          <li>
            <strong>Compare at the crank:</strong> PISTON predicts power at the crank. A chassis
            dyno measures at the wheels, so its figures aren&apos;t directly comparable without an
            allowance for drivetrain loss.
          </li>
          <li>
            <strong>Use the dyno&apos;s correction standard and conditions:</strong>{' '}
            <code className={codeClass}>simulate</code> takes{' '}
            <code className={codeClass}>--correction</code> (for example{' '}
            <code className={codeClass}>SAE_J1349</code> or{' '}
            <code className={codeClass}>DIN_70020</code>) and the test conditions:{' '}
            <code className={codeClass}>--altitude</code> in metres,{' '}
            <code className={codeClass}>--ambient-pressure</code> in Pa,{' '}
            <code className={codeClass}>--ambient-temp</code> in kelvin and{' '}
            <code className={codeClass}>--humidity</code> from 0 to 1.{' '}
            <code className={codeClass}>report</code> takes{' '}
            <code className={codeClass}>--correction</code>.
          </li>
          <li>
            <strong>Compare wide-open-throttle pulls:</strong> part-throttle output is not
            validated.
          </li>
          <li>
            <strong>Compare with your dyno data directly:</strong>{' '}
            <code className={codeClass}>validate-dyno</code> runs a configuration against a dyno
            data file. The file format is in{' '}
            <code className={codeClass}>docs\validation\validation_data_guide.md</code> in the
            download.
            <code className={`${cmdClass} mt-2`}>
              bin\piston.exe validate-dyno --engine data\engines\ls3_stock.json --validation
              $HOME\my_dyno.json
            </code>
          </li>
        </ol>
        <div className="bg-background-secondary border-l-4 border-accent-primary p-4 mt-4">
          <p className="text-sm text-text-tertiary">
            <strong>Measured accuracy:</strong> {accuracyParagraph} Per-engine results are on{' '}
            <Link href="/docs/accuracy/" className={linkClass}>
              the accuracy page
            </Link>
            . See also{' '}
            <Link href="/faq/#trust-numbers" className={linkClass}>
              Can I trust PISTON&apos;s numbers for a real build?
            </Link>
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'accuracy-limitations',
    title: 'What PISTON Can and Cannot Simulate',
    problem: 'What are the limits of the simulation?',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">Not simulated, or only in part:</p>
        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
          <li>
            <strong>Gas exchange:</strong> not simulated. There is no valve flow, blowdown or ram
            effect, so PISTON can&apos;t tune runners or headers.
          </li>
          <li>
            <strong>Breathing:</strong> volumetric efficiency comes from a calibrated correlation,
            not gas dynamics, and it drives every reported number.
          </li>
          <li>
            <strong>Forced induction:</strong> turbocharger and supercharger models with compressor
            maps are included but not yet validated, and neither is turbo lag.
          </li>
          <li>
            <strong>Part throttle:</strong> modelled but not validated; treat part-load output as
            untested.
          </li>
          <li>
            <strong>Diesel:</strong> basic compression-ignition engines run, but no diesel result is
            validated; treat them as indicative only.
          </li>
          <li>
            <strong>Rotary (Wankel) engines:</strong> not supported.
          </li>
          <li>
            <strong>Emissions:</strong> no NOx, CO, HC or particulate output.
          </li>
          <li>
            <strong>Valve springs:</strong> no spring, float or surge model.
          </li>
        </ul>
        <p className="text-text-secondary mt-3">What release {release.version} includes:</p>
        <ul className="list-disc list-inside space-y-1 text-text-secondary ml-4">
          <li>
            Four-stroke spark-ignition engines, naturally aspirated or boosted, on a crank-angle
            thermodynamic cycle with Wiebe combustion and Woschni heat transfer
          </li>
          <li>
            Knock-limited spark advance from a Livengood–Wu knock integral (results don&apos;t flag
            points that would knock)
          </li>
          <li>Cam phasing (VVT, set in the configuration) and VTEC</li>
          <li>SAE J1349 and DIN 70020 corrections</li>
          <li>A Windows GUI (alpha: unvalidated and incomplete) and a command-line tool</li>
          <li>CSV, JSON and HTML report output</li>
        </ul>
        <p className="text-sm text-text-tertiary mt-4">
          The full list is in{' '}
          <Link href="/docs/limitations/" className={linkClass}>
            Known limitations
          </Link>
          . For the bundled engines, parts and fuels, see the{' '}
          <Link href="/faq/#engines-and-parts" className={linkClass}>
            FAQ
          </Link>
          .
        </p>
      </div>
    ),
  },
  {
    id: 'export-csv-failed',
    title: 'Cannot Export to CSV',
    problem: 'Writing a CSV fails, or the file is not where you expected',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">
          The <code className={codeClass}>-o</code> option writes the results to a file:
        </p>
        <code className={cmdClass}>
          bin\piston.exe simulate -c data\engines\ford_coyote_50.json -o $HOME\coyote.csv
        </code>
        <p className="text-text-secondary mt-3">If the file can&apos;t be written:</p>
        <ol className="list-decimal list-inside space-y-3 text-text-secondary ml-4">
          <li>
            <strong>Write to your home folder:</strong> Windows protects{' '}
            <code className={codeClass}>C:\Program Files</code>, so PISTON can&apos;t save into its
            installed folder. Use a path under <code className={codeClass}>$HOME</code>, as above.
          </li>
          <li>
            <strong>Make sure the folder exists:</strong> PISTON creates the file, not the folder it
            goes in.
          </li>
          <li>
            <strong>Close file if open:</strong> If file already exists and is open in Excel/etc.,
            close it first.
          </li>
          <li>
            <strong>Check where it went:</strong> a relative path is relative to the folder you ran
            the command from, and PISTON prints the path it wrote (
            <code className={codeClass}>Curve written to: …</code>).
          </li>
        </ol>
        <p className="text-text-secondary mt-3">
          For JSON, run the full workflow with <code className={codeClass}>-f json</code>;{' '}
          <code className={codeClass}>export</code> converts a run&apos;s results between JSON and
          CSV:
        </p>
        <code className={cmdClass}>
          bin\piston.exe run -c data\engines\ford_coyote_50.json -o $HOME\run.json -f json
        </code>
        <code className={cmdClass}>bin\piston.exe export -i $HOME\run.json -o $HOME\run.csv</code>
        <p className="text-sm text-text-tertiary mt-4">
          In the GUI, File → Export Results (Ctrl+E) saves a CSV, and the Results panel&apos;s File
          menu also offers JSON. Both work once a run has produced results.
        </p>
      </div>
    ),
  },
  {
    id: 'export-excel-import',
    title: 'Opening CSV in Excel',
    problem: 'How do I properly import PISTON CSV data into Excel?',
    solution: (
      <div className="space-y-3">
        <p className="text-text-secondary">
          The CSV that <code className={codeClass}>simulate -o</code> writes has four columns: RPM,
          Torque_Nm, Torque_lbft and Power_HP. To import it into Excel:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-text-secondary ml-4">
          <li>Open Excel (blank workbook)</li>
          <li>Go to Data → Get Data → From File → From Text/CSV</li>
          <li>Select your PISTON CSV file</li>
          <li>Preview will show columns correctly</li>
          <li>Click "Load" to import</li>
        </ol>
        <p className="text-text-secondary mt-3">Create power curve graph:</p>
        <ol className="list-decimal list-inside space-y-2 text-text-secondary ml-4">
          <li>Select the RPM, Power_HP, and Torque_lbft columns</li>
          <li>
            Insert → Charts → Scatter with Smooth Lines (a scatter chart puts the first column, RPM,
            on the x-axis)
          </li>
          <li>Customize axis labels, title, colors</li>
          <li>Right-click chart → Select Data to add/remove series</li>
        </ol>
        <div className="bg-background-secondary border-l-4 border-accent-tertiary p-4 mt-4">
          <p className="text-sm text-text-tertiary">
            <strong>Pro tip:</strong> Add a secondary Y-axis for torque if the scales differ
            significantly.
          </p>
        </div>
      </div>
    ),
  },
]

export default function TroubleshootingPage(): React.ReactElement {
  return (
    <DocArticle path={PATH}>
      <section aria-labelledby="on-windows" className="mb-16">
        <h2 id="on-windows" className="font-mono text-2xl md:text-3xl font-bold mb-8">
          On Windows: installing, running and saving results
        </h2>
        <div className="space-y-12">
          {articles.map((article) => (
            <section key={article.id} id={article.id} className="scroll-mt-24">
              <h3 className="font-mono text-xl font-bold mb-2">{article.title}</h3>
              <p className="text-text-tertiary text-sm mb-4">{article.problem}</p>
              {article.solution}
            </section>
          ))}
        </div>
      </section>
    </DocArticle>
  )
}
