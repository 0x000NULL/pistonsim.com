import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import Breadcrumb from '@/components/Breadcrumb'
import StructuredData from '@/components/StructuredData'
import { TERMINAL_OUTPUT } from '@/components/terminalDemoOutput'
import FACTS from '@/lib/accuracy.generated.json'
import { exampleReport, readExampleReport } from '@/lib/exampleReport'
import { definition, platformLine, release } from '@/lib/release'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbs, pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'Example PISTON HTML Report: Ford Coyote 5.0',
  `A real report from PISTON ${release.version} for the bundled Ford Coyote 5.0: peak power and torque, spec, curve table and the exact command that made it.`
)

const PATH = '/docs/examples/ford-coyote-50/'
const report = readExampleReport()
const H1 = `Example report: ${report.engine}`

// The same engine's row in the shipped accuracy table
const coyoteRow = FACTS.perEngine.find((e) => e.engine.startsWith('Ford Coyote'))
if (!coyoteRow) throw new Error('The Ford Coyote is missing from lib/accuracy.generated.json')
const accuracyRow = coyoteRow

const link = 'text-accent-primary hover:underline'
const h2 = 'font-display font-bold text-3xl text-cyan mb-6'
const pre = 'bg-black text-accent-tertiary p-4 font-mono text-xs overflow-x-auto whitespace-pre'
const th = 'p-3 font-mono text-text-primary'

export default function ExampleReportPage(): React.ReactElement {
  const [header, ...rows] = report.curve
  return (
    <>
      <StructuredData data={pageGraph(PATH, { name: H1, dateModified: '2026-12-24' })} />
      <Header />
      <main id="main-content" tabIndex={-1} className="focus:outline-none min-h-screen pt-24">
        <div className="container-custom mx-auto max-w-5xl px-4 py-16 space-y-16">
          <section className="space-y-6">
            <Breadcrumb items={breadcrumbs(PATH)} />
            <h1 className="font-display font-bold text-4xl md:text-6xl text-cyan leading-[1.1] tracking-tight">
              {H1}
            </h1>
            <p className="text-text-secondary text-lg">
              This is the HTML report that the PISTON engine simulator {release.version} writes for
              the {report.engine} configuration in the download. Apart from one labelled conversion
              to kW, the figures on this page are the report&apos;s own, unedited; only the layout
              is this site&apos;s. It is a simulation, not a dyno measurement.
            </p>
            <p>
              {/* Pages serves x.html at x and 308-redirects x.html there */}
              <a href={exampleReport.file.replace(/\.html$/, '')} className={link}>
                Open the original report file, coyote.html
              </a>
            </p>
          </section>

          <section aria-labelledby="how-it-was-made">
            <h2 id="how-it-was-made" className={h2}>
              How it was made
            </h2>
            <dl className="space-y-4 text-text-secondary">
              <div>
                <dt className="font-mono text-text-primary">Version</dt>
                <dd>
                  PISTON {release.version}, released {release.date}: the portable ZIP from the{' '}
                  <Link href="/download/" className={link}>
                    download page
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-text-primary">Command, run in the unzipped folder</dt>
                <dd>
                  <pre className={`${pre} mt-2`}>{exampleReport.command}</pre>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-text-primary">What it printed</dt>
                <dd>
                  <pre className={`${pre} mt-2`}>{exampleReport.console}</pre>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-text-primary">The report&apos;s header line</dt>
                <dd>{report.meta}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="the-report" className="space-y-8">
            <h2 id="the-report" className={h2}>
              The report
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {report.peaks.map((peak, i) => (
                <div
                  key={peak.label}
                  className="border-2 border-dashed border-accent-primary p-6 bg-background-secondary"
                >
                  <div className="font-mono text-3xl font-bold text-cyan">{peak.value}</div>
                  <div className="text-text-secondary text-sm">{peak.label}</div>
                  <div className="text-text-tertiary text-sm mt-2">
                    {i === 0 ? `${report.metric.kW} kW` : `${report.metric.nm} N·m`}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-text-tertiary text-sm">
              kW is converted from the report&apos;s horsepower on this page (1 hp = 0.7457 kW); N·m
              is the report&apos;s own figure from its curve table.
            </p>

            <div>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                Specification
              </h3>
              <table className="text-sm text-left border-2 border-dashed border-border">
                <tbody className="divide-y divide-border text-text-secondary">
                  {report.spec.map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row" className={th}>
                        {label}
                      </th>
                      <td className="p-3">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                Power and torque
              </h3>
              <div
                className="bg-white p-4 overflow-x-auto [&_svg]:max-w-full [&_svg]:h-auto"
                dangerouslySetInnerHTML={{ __html: report.chart }}
              />
            </div>

            <div>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                Curve data
              </h3>
              <div className="overflow-x-auto border-2 border-dashed border-border">
                <table className="w-full text-sm text-right font-mono">
                  <thead className="bg-background-secondary">
                    <tr>
                      {header.map((cell) => (
                        <th key={cell} scope="col" className={th}>
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    {rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i} className="p-2">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p
              className="border-2 border-dashed border-border p-6 bg-background-secondary text-text-secondary text-sm"
              dangerouslySetInnerHTML={{ __html: report.disclaimer }}
            />
          </section>

          <section aria-labelledby="simulate">
            <h2 id="simulate" className={h2}>
              The same engine from the command line
            </h2>
            <p className="text-text-secondary mb-4">
              The unedited output of <code className="font-mono">simulate</code> for the same
              configuration:
            </p>
            <pre className={pre}>{TERMINAL_OUTPUT}</pre>
          </section>

          <section aria-labelledby="other-figures" className="max-w-4xl">
            <h2 id="other-figures" className={h2}>
              Why the accuracy table lists other figures
            </h2>
            <p className="text-text-secondary">
              This report is uncorrected, the default for <code className="font-mono">report</code>.
              The accuracy table in the download compares SAE J1349-corrected figures, so it lists
              this engine at {accuracyRow.simHp} hp and {accuracyRow.simTq} lb-ft.{' '}
              <Link href="/docs/accuracy/" className={link}>
                How accurate is PISTON?
              </Link>
            </p>
          </section>

          <section className="text-center border-2 border-dashed border-accent-primary p-10 bg-background-secondary">
            <h2 className="font-display font-bold text-3xl text-cyan mb-4">Run it yourself</h2>
            <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
              {definition} Unzip the portable ZIP and run the command above in that folder.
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
