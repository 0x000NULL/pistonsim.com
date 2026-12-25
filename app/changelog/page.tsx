import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import StructuredData from '@/components/StructuredData'
import { accuracy, downloadUrl, release, sizeMB } from '@/lib/release'
import { breadcrumbs, pageGraph } from '@/lib/structuredData'

const link = 'text-accent-primary hover:text-accent-tertiary underline'

const oldFiles = [
  {
    name: 'PISTON-0.1.0-alpha-win64.exe',
    size: '6.5',
    sha256: 'd779caa13d3a158777d4f1e04b2711ea311d83453e380724e562359a4e8f6dba',
  },
  {
    name: 'PISTON-0.1.0-alpha-win64.zip',
    size: '7.6',
    sha256: '7bfda6d91cf9d6da4fefe1ff437dac3a4518478c48d164710fafbd6f77eaa784',
  },
]

export default function ChangelogPage(): React.ReactElement {
  // The top card reads the current release. Before lib/release.ts moves on, copy its values into a
  // card of its own below, the way 0.1.0-alpha has.
  const files = [release.installer, release.portable]

  return (
    <>
      {/* Here, not in app/changelog/layout.tsx: that layout also wraps each release's notes page */}
      <StructuredData data={pageGraph('/changelog/')} />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        <section className="container-custom py-20 md:py-32 max-w-4xl">
          <Breadcrumb items={breadcrumbs('/changelog/')} className="mb-8" />
          <h1 className="font-mono text-4xl md:text-6xl lg:text-7xl font-bold mb-6 uppercase">
            Changelog
          </h1>
          <p className="text-lg md:text-xl text-text-secondary mb-16">
            Release notes for each release of the PISTON engine simulator, newest first.
          </p>

          <article
            id={`v${release.version}`}
            className="scroll-mt-24 border-2 border-dashed border-accent-primary bg-accent-primary/5 p-8 mb-12"
          >
            <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">v{release.version}</h2>
            <p className="text-text-secondary mb-6">
              Released <time dateTime={release.date}>{release.date}</time>. The first signed public
              release, for 64-bit Windows. Its results differ from 0.1.0-alpha&apos;s, so run your
              engines again before you compare them.
            </p>

            <ul className="list-disc pl-6 space-y-2 text-text-secondary mb-6">
              <li>
                Signed files: both programs, their DLLs, the installer and the uninstaller carry the
                signature of Ethan Aldrich, with a timestamp
              </li>
              <li>
                New outputs: air-fuel ratio, manifold pressure, exhaust temperature, fuel flow and
                BSFC in CSV, JSON and the HTML report
              </li>
              <li>
                Physics: the working gas has its real composition, friction comes from cited
                correlations for each engine class, and spark timing reaches the combustion and
                knock models
              </li>
              <li>
                Boost: turbo and supercharger speed come from a power balance and the pulley, and an
                engine file can carry its own compressor map (still unvalidated)
              </li>
              <li>Removed: the exhaust tuning option. Engine files that use it no longer load</li>
              <li>
                Fixed: inertia pulls that hung or oscillated under boost, false knock warnings on
                diesels, and wrong entries in the parts catalogue
              </li>
            </ul>

            <p className="text-text-secondary mb-6">
              Accuracy: {accuracy.powerMape}% average peak-power error and {accuracy.torqueMape}%
              average peak-torque error across {accuracy.engines} engines, at wide-open throttle.{' '}
              <Link href="/docs/accuracy/" className={link}>
                How accurate is PISTON?
              </Link>
            </p>

            <h3 className="font-mono text-lg font-bold mb-3">Downloads</h3>
            <ul className="space-y-3 text-text-secondary mb-6">
              {files.map((f) => (
                <li key={f.name}>
                  <a href={downloadUrl(f)} className={link}>
                    {f.label}
                  </a>{' '}
                  ({f.name}, {sizeMB(f)} MB)
                  <br />
                  SHA-256: <code className="text-accent-tertiary break-all">{f.sha256}</code>
                </li>
              ))}
            </ul>
            <p className="text-text-secondary mb-6">
              How to install and check the files:{' '}
              <Link href="/download/" className={link}>
                download page
              </Link>
              .
            </p>

            <Link href="/changelog/0-2-1-alpha/" className={`${link} font-mono font-bold`}>
              Full release notes for v{release.version}
            </Link>
          </article>

          <article
            id="v0.1.0-alpha"
            className="scroll-mt-24 border-2 border-dashed border-border p-8"
          >
            <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">v0.1.0-alpha</h2>
            <p className="text-text-secondary mb-6">
              Released <time dateTime="2026-09-23">2026-09-23</time>. The first public release, for
              64-bit Windows.
            </p>

            <ul className="list-disc pl-6 space-y-2 text-text-secondary mb-6">
              <li>
                Windows GUI (piston-gui.exe) with configuration, results, live dashboard, parts,
                comparison and settings panels, and results export (partial and unvalidated; still
                incomplete)
              </li>
              <li>
                Command-line tool (piston.exe) with the run, simulate, report, optimize, validate,
                validate-dyno, export, wizard, parts and version commands; the report command writes
                a self-contained HTML report
              </li>
              <li>
                Virtual dyno: inertia and brake dyno simulation with SAE, DIN and ISO corrections,
                and CSV and JSON export
              </li>
              <li>
                Thermodynamic cycle model with Wiebe combustion, Woschni heat transfer and a
                variable ratio of specific heats; turbocharger and supercharger models with
                compressor maps (partial and unvalidated; limited map coverage)
              </li>
              <li>
                Parts database with 267 parts (partial and unvalidated; the data is still being
                audited for correctness), which the parts commands query and apply to an engine
                configuration
              </li>
              <li>
                An end-user licence in every package: free to use for any purpose, including
                commercial work
              </li>
            </ul>

            <h3 className="font-mono text-lg font-bold mb-3">Files</h3>
            <p className="text-text-secondary mb-3">
              These are no longer offered for download. The checksums are here so you can check a
              copy you already have.
            </p>
            <ul className="space-y-3 text-text-secondary mb-6">
              {oldFiles.map((f) => (
                <li key={f.name}>
                  {f.name} ({f.size} MB)
                  <br />
                  SHA-256: <code className="text-accent-tertiary break-all">{f.sha256}</code>
                </li>
              ))}
            </ul>

            <Link href="/changelog/0-1-0-alpha/" className={`${link} font-mono font-bold`}>
              Full release notes for v0.1.0-alpha
            </Link>
          </article>
        </section>

        <section className="py-20 bg-background-secondary">
          <div className="container-custom max-w-2xl text-center">
            <h2 className="font-mono text-3xl md:text-4xl font-bold mb-6">STAY UPDATED</h2>
            <p className="text-lg text-text-secondary mb-8">
              Get notified when new versions are released and features are added
            </p>
            <div className="max-w-md mx-auto">
              <NewsletterForm variant="inline" placeholder="your@email.com" />
            </div>
            <p className="text-sm text-text-tertiary mt-6">
              We respect your privacy. Unsubscribe anytime. See our{' '}
              <Link href="/privacy/" className={link}>
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
