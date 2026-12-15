import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ShopApplicationForm from '@/components/ShopApplicationForm'
import { pageMetadata } from '@/lib/seo'
import { PUBLISHER, definition } from '@/lib/release'
import accuracyReport from '@/lib/accuracy.generated.json'

const title = 'Virtual Dyno for Engine Shops: Validate PISTON on Your Dyno'
const description =
  'Tuning shop with an engine or chassis dyno? Predict a customer build with PISTON, lock the prediction, pull the engine and publish both. Apply here.'

export const metadata: Metadata = pageMetadata(title, description)

// The per-engine range comes from the shipped accuracy report, never typed by hand
const hp = accuracyReport.perEngine.map((e) => e.hpError)
const tq = accuracyReport.perEngine.map((e) => e.tqError)
const measured = accuracyReport.perEngine.filter((e) => e.reference === 'measured').length
const signed = (v: number): string => `${v > 0 ? '+' : ''}${v}%`
const range = (errors: number[]): string =>
  `${signed(Math.min(...errors))} to ${signed(Math.max(...errors))}`

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: title,
  description,
  url: 'https://pistonsim.com/shops/',
  publisher: { '@type': 'Organization', name: PUBLISHER },
}

const h2 = 'font-mono text-2xl md:text-3xl font-bold mb-4 mt-16'
const p = 'text-lg text-text-secondary leading-relaxed mb-6'
const list = 'list-disc pl-6 space-y-3 text-lg text-text-secondary leading-relaxed mb-6'
const link = 'text-accent-primary hover:underline'

export default function ShopsPage(): React.ReactElement {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        <section className="container-custom py-20 md:py-32 max-w-3xl">
          <h1 className="font-mono text-4xl md:text-6xl lg:text-7xl font-bold mb-10 uppercase">
            Help validate PISTON on your dyno
          </h1>
          <p className={p}>{definition} Free for any use, including paid work in your shop.</p>
          <p className={p}>
            The strongest test of a simulator is a prediction made before the engine runs.
            Validation partners give PISTON that test: a customer build is predicted and the
            prediction is locked, then the engine goes on your dyno, and both numbers are published,
            whatever they show.
          </p>

          <h2 className={h2}>What PISTON does for a shop</h2>
          <ul className={list}>
            <li>
              <code>piston report</code> writes a self-contained HTML page for an engine: its
              specification, power and torque curves, peak figures and curve data, ready to send to
              a customer.
            </li>
            <li>
              <code>piston optimize</code> sweeps one or more engine-config values, such as
              compression ratio, and ranks every combination by peak power, peak torque, average
              power or power at a chosen RPM.
            </li>
            <li>
              <code>piston validate-dyno</code> compares a simulation with a real dyno run saved as
              a JSON validation file. With <code>--history</code> it lists its saved reports, newest
              first; with <code>--regression</code> it compares a set of reports with a baseline and
              fails when the error grows past a threshold.
            </li>
            <li>
              Five correction standards: SAE J1349, DIN 70020, JIS B 8002, ECE R85 and ISO 1585,
              chosen with <code>--correction</code> when you simulate or write a report.
            </li>
            <li>
              Fuel octane is an input: set the fuel&apos;s research octane number (RON) as{' '}
              <code>fuel_ron</code> in the engine config, or give it when <code>piston wizard</code>{' '}
              asks, and the knock model uses it.
            </li>
          </ul>
          <p className={p}>
            <Link href="/download/" className={link}>
              Download PISTON for Windows
            </Link>
          </p>

          <h2 className={h2}>How accurate is it today?</h2>
          <p className={p}>
            In the accuracy table of release {accuracyReport.version}, simulated peak power differs
            from the reference figure by {range(hp)}, engine by engine, and peak torque by{' '}
            {range(tq)}. Only {measured} of the {accuracyReport.engines} references are measured
            dyno charts; the others are manufacturer ratings or historical estimates. Results from
            real dynos are what the table needs most.
          </p>
          <p className={p}>
            <Link href="/faq/#accuracy" className={link}>
              How accurate is PISTON?
            </Link>
          </p>

          <h2 className={h2}>Validation partners: what we ask</h2>
          <ul className={list}>
            <li>A customer build that is going on your dyno anyway.</li>
            <li>
              An engine dyno is preferred. A chassis dyno works if you state the drivetrain loss you
              assume, because PISTON predicts power at the crank.
            </li>
            <li>
              Naturally aspirated builds first: PISTON&apos;s turbocharger and supercharger models
              are not validated yet.
            </li>
            <li>
              The prediction is locked before the pull: the SHA-256 hash of the prediction file is
              sent or published before the dyno run, and the file itself after it. A locked
              prediction is never changed; if the config was wrong, that is a result too.
            </li>
            <li>
              The pull is recorded with its dyno type, correction standard, ambient pressure,
              temperature and humidity, fuel and operator.
            </li>
            <li>
              Consent to publish is given when the prediction is locked, and it covers the result,
              whatever it is.
            </li>
            <li>
              The published result includes the engine config, the prediction, the shop that ran the
              dyno and the dyno sheet.
            </li>
          </ul>

          <h2 className={h2}>Do customer builds stay private?</h2>
          <p className={p}>
            In everyday use, yes. PISTON runs on your PC and makes no network connections, so engine
            configs and results stay where you save them. A validation result is the exception: it
            is published in full, so choose a build whose owner agrees to that.
          </p>

          <h2 className={h2}>Shop pilot: waiting list</h2>
          <p className={p}>
            The shop pilot is not open yet. For now it is a waiting list, and shops that apply below
            are on it.
          </p>

          <h2 id="apply" className={h2}>
            Apply
          </h2>
          <p className={p}>
            Tell us about your shop and the build. The answers go by email to support@pistonsim.com,
            and nothing is published from an application.{' '}
            <Link href="/privacy/#shop-applications" className={link}>
              How the answers are used and kept
            </Link>
            .
          </p>
          <ShopApplicationForm />
        </section>
      </main>
      <Footer />
    </>
  )
}
