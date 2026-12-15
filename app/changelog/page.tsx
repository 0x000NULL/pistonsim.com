import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import StructuredData from '@/components/StructuredData'
import { accuracy, downloadUrl, release, sizeMB } from '@/lib/release'
import { breadcrumbs, pageGraph } from '@/lib/structuredData'

const link = 'text-accent-primary hover:text-accent-tertiary underline'

export default function ChangelogPage(): React.ReactElement {
  // shortcut: reads the current release; copy its values in here before lib/release.ts moves on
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
            className="scroll-mt-24 border-2 border-dashed border-accent-primary bg-accent-primary/5 p-8"
          >
            <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">v{release.version}</h2>
            <p className="text-text-secondary mb-6">
              Released <time dateTime={release.date}>{release.date}</time>. The first public
              release, for 64-bit Windows.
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
                Parts database with {release.contents.parts} parts (partial and unvalidated; the
                data is still being audited for correctness), which the parts commands query and
                apply to an engine configuration
              </li>
              <li>
                An end-user licence in every package: free to use for any purpose, including
                commercial work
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

            <Link href="/changelog/0-1-0-alpha/" className={`${link} font-mono font-bold`}>
              Full release notes for v{release.version}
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
