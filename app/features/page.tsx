'use client'

import { m } from 'framer-motion'
import Breadcrumb from '@/components/Breadcrumb'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import SectionDivider from '@/components/SectionDivider'
import ListItem from '@/components/ListItem'
import NewsletterForm from '@/components/NewsletterForm'
import { fadeInUp, fadeInUpTransition, fadeIn, viewportConfig } from '@/lib/animations'
import { FiArrowRight, FiDownload } from '@/lib/icons'
import { accuracy, accuracyParagraph, release } from '@/lib/release'
import { breadcrumbs } from '@/lib/structuredData'

export default function Features(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="focus:outline-none min-h-screen pt-24">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container-custom mx-auto max-w-6xl">
            <Breadcrumb items={breadcrumbs('/features/')} className="mb-8" />
            <m.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={fadeInUpTransition}
              className="text-center space-y-8 mb-20"
            >
              <h1 className="font-display font-bold text-5xl md:text-7xl text-cyan leading-[1.1] tracking-tight uppercase">
                What PISTON simulates
              </h1>
              <p className="text-text-secondary text-lg md:text-xl max-w-3xl mx-auto">
                What {release.version} does: a Windows GUI and a command-line tool; a crank-angle
                thermodynamic cycle with Wiebe combustion and Woschni heat transfer; a virtual
                inertia and brake dyno with SAE J1349 and DIN 70020 corrections; knock-limited spark
                advance (Livengood–Wu); cam phasing (VVT) and VTEC; turbocharger and supercharger
                models (partial, not yet validated); {release.contents.fuels} fuels, from 87-octane
                gasoline to E85 and methanol; {release.contents.engines} bundled engines and a{' '}
                {release.contents.parts}-part catalogue (alpha, being audited); CSV, JSON and
                HTML-report output. The GUI is alpha: it works, but it is unvalidated and
                incomplete.
              </p>
            </m.div>

            <SectionDivider />

            {/* Virtual Dyno System */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12">
                VIRTUAL DYNO SYSTEM
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-4">
                    Environmental Correction
                  </h3>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <ListItem>SAE J1349 standard correction</ListItem>
                    <ListItem>DIN 70020 standard correction</ListItem>
                    <ListItem>JIS, ECE and ISO 1585 corrections from the command line</ListItem>
                    <ListItem>Altitude, pressure, temperature and humidity settings</ListItem>
                  </ul>
                </div>

                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-4">
                    Operating Modes
                  </h3>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <ListItem>TIME_BASED: Realistic acceleration simulation</ListItem>
                    <ListItem>STATIC: Direct calculation for validation</ListItem>
                    <ListItem>Configurable inertia modeling</ListItem>
                    <ListItem>Optional friction and windage loss modeling</ListItem>
                  </ul>
                </div>
              </div>

              <div className="border-2 border-dashed border-accent-primary p-8 bg-background-secondary">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-2 md:mb-0">
                    Accuracy
                  </h3>
                  <span className="text-success font-mono text-lg">
                    {accuracy.powerMape}% avg peak-power error
                  </span>
                </div>
                <p className="text-text-secondary mb-4">{accuracyParagraph}</p>
                <div className="flex flex-wrap gap-4 text-xs font-mono text-text-tertiary">
                  <span className="border border-border px-3 py-1">LS3 6.2L V8</span>
                  <span className="border border-border px-3 py-1">LT4 Supercharged</span>
                  <span className="border border-border px-3 py-1">2JZ-GTE Turbocharged</span>
                </div>
              </div>
            </m.div>

            <SectionDivider />

            {/* Parts Database */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12">PARTS CATALOGUE</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-6 bg-background-secondary">
                  <h3 className="font-display font-semibold text-lg text-cyan mb-3">
                    GM LS Family
                  </h3>
                  <ul className="space-y-1 text-text-secondary text-sm">
                    <li>→ LS1, LS2, LS3, LS7</li>
                    <li>→ LS9 (supercharged)</li>
                    <li>→ LSA and LT4 supercharger cams</li>
                    <li>→ Compatible components</li>
                  </ul>
                </div>

                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-6 bg-background-secondary">
                  <h3 className="font-display font-semibold text-lg text-cyan mb-3">
                    Honda B/K Series
                  </h3>
                  <ul className="space-y-1 text-text-secondary text-sm">
                    <li>→ B16A, B18C (VTEC)</li>
                    <li>→ K20A, K24A</li>
                    <li>→ Turbo applications</li>
                  </ul>
                </div>

                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-6 bg-background-secondary">
                  <h3 className="font-display font-semibold text-lg text-cyan mb-3">
                    Small Block Chevy
                  </h3>
                  <ul className="space-y-1 text-text-secondary text-sm">
                    <li>→ 350, 383 stroker</li>
                    <li>→ Aftermarket support</li>
                  </ul>
                </div>
              </div>

              <div className="border-2 border-dashed border-border p-8 bg-background-secondary">
                <h3 className="font-display font-semibold text-xl text-cyan mb-4">
                  Compatibility Checks
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <ListItem>Automatic bore spacing validation</ListItem>
                    <ListItem>Rod ratio, bearing and wrist-pin checks</ListItem>
                  </ul>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <ListItem>Physical fitment verification (deck-height stack)</ListItem>
                    <ListItem>Applies a checked build to an engine config</ListItem>
                  </ul>
                </div>
              </div>
              <p className="text-text-tertiary text-sm mt-6">
                The catalogue holds {release.contents.parts} parts. The parts data is alpha and is
                still being audited.
              </p>
            </m.div>

            <SectionDivider />

            {/* Physics-Based Modeling */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12">
                PHYSICS-BASED THERMODYNAMICS
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-4">
                    Thermodynamic Engine
                  </h3>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <ListItem>Knock-limited spark advance (Livengood–Wu)</ListItem>
                    <ListItem>Wiebe function implementation</ListItem>
                    <ListItem>Heat transfer to cylinder walls</ListItem>
                    <ListItem>Multiple fuel support (gasoline, E85, race gas)</ListItem>
                  </ul>
                </div>

                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-4">
                    Mechanical Systems
                  </h3>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <ListItem>Slider-crank kinematics</ListItem>
                    <ListItem>Chen-Flynn friction modeling</ListItem>
                    <ListItem>Force analysis (cylinder pressure → torque)</ListItem>
                    <ListItem>Cam phasing (VVT) and VTEC</ListItem>
                  </ul>
                </div>
              </div>

              <div className="border-2 border-dashed border-border p-8 bg-background-secondary">
                <h3 className="font-display font-semibold text-xl text-cyan mb-4">Known Limits</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <ListItem>
                      No gas-exchange simulation: no valve flow, blowdown or ram effects
                    </ListItem>
                    <ListItem>No valve-spring, valve-float or surge model</ListItem>
                  </ul>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <ListItem>Part throttle is modeled but not validated</ListItem>
                    <ListItem>
                      Diesel is partial and not validated; rotary engines are not supported
                    </ListItem>
                  </ul>
                </div>
              </div>
            </m.div>

            <SectionDivider />

            {/* UI Preview Section */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12">USER INTERFACE</h2>

              <div className="border-2 border-dashed border-border p-8 bg-background-secondary">
                <div className="text-center mb-6">
                  <p className="text-text-secondary mb-4">
                    The download includes a Windows GUI (
                    <code className="font-mono">bin\piston-gui.exe</code>) and a command-line tool (
                    <code className="font-mono">bin\piston.exe</code>).
                  </p>
                  <div className="inline-block px-4 py-2 bg-accent-primary/10 border border-dashed border-accent-primary rounded text-accent-primary text-sm font-display font-semibold">
                    Alpha: unvalidated and incomplete
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-text-primary mb-4">
                      Panels
                    </h3>
                    <ul className="space-y-2 text-text-secondary">
                      <ListItem>Live RPM, power and torque gauges during a run</ListItem>
                      <ListItem>Power and torque curves in the Results panel</ListItem>
                      <ListItem>Interactive parts browser with compatibility checking</ListItem>
                      <ListItem>Configuration save/load management</ListItem>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display font-semibold text-lg text-text-primary mb-4">
                      Workflow
                    </h3>
                    <ul className="space-y-2 text-text-secondary">
                      <ListItem>Dockable panels you can rearrange</ListItem>
                      <ListItem>Comparison panel for several runs</ListItem>
                      <ListItem>Ctrl+R runs a simulation, Ctrl+E exports results</ListItem>
                      <ListItem>Export results to CSV or JSON</ListItem>
                    </ul>
                  </div>
                </div>
              </div>
            </m.div>

            <SectionDivider />

            {/* Sample Output Section */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12">OUTPUT</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-2 border-dashed border-border p-6 bg-background-secondary">
                  <h3 className="font-display font-semibold text-lg text-cyan mb-4">
                    Performance Curves
                  </h3>
                  <code className="block font-mono text-xs text-text-secondary mb-4 break-all">
                    bin\piston.exe simulate -c data\engines\ford_coyote_50.json -o coyote.csv
                  </code>
                  <p className="text-text-tertiary text-xs">
                    Writes the swept RPM, torque and power curve to a CSV file.
                  </p>
                </div>

                <div className="border-2 border-dashed border-border p-6 bg-background-secondary">
                  <h3 className="font-display font-semibold text-lg text-cyan mb-4">HTML Report</h3>
                  <code className="block font-mono text-xs text-text-secondary mb-4 break-all">
                    bin\piston.exe report -c data\engines\ford_coyote_50.json -o coyote.html
                  </code>
                  <p className="text-text-tertiary text-xs">
                    A self-contained page with the engine spec, the curve and the peaks.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-6 border-2 border-dashed border-accent-primary bg-background-secondary">
                <h3 className="font-display font-semibold text-lg text-text-primary mb-3">
                  Data Export
                </h3>
                <p className="text-text-secondary text-sm">
                  Results export to CSV or JSON for further analysis in Excel, Python, MATLAB, or
                  your preferred data analysis tools. The <code className="font-mono">export</code>{' '}
                  command converts a run&apos;s results between the two formats.
                </p>
              </div>
            </m.div>

            <SectionDivider />

            {/* CTA */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="text-center border-2 border-dashed border-accent-primary p-12 bg-background-secondary"
            >
              <h2 className="font-display font-bold text-4xl text-cyan mb-4 leading-[1.1]">
                READY TO BUILD?
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
                Start testing your engine configurations today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button href="/download/" size="lg">
                  <FiDownload className="mr-2" />
                  Download for Windows (free)
                </Button>
                <Button href="/docs/" size="lg" variant="secondary">
                  Read the quick start
                  <FiArrowRight className="ml-2" />
                </Button>
              </div>

              {/* Newsletter Signup */}
              <div className="max-w-md mx-auto pt-8 border-t-2 border-dashed border-border">
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                  Get Feature Updates
                </h3>
                <p className="text-text-secondary text-sm mb-6">
                  Subscribe for notifications when new features ship.
                </p>
                <NewsletterForm variant="inline" placeholder="Enter your email" />
              </div>
            </m.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
