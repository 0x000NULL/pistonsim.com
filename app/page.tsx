'use client'

import { m } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import FeatureCard from '@/components/FeatureCard'
import SectionDivider from '@/components/SectionDivider'
import ListItem from '@/components/ListItem'
import NewsletterForm from '@/components/NewsletterForm'
import StructuredData from '@/components/StructuredData'
import PistonAnimation from '@/components/PistonAnimation'
import TerminalDemo from '@/components/TerminalDemo'
import { fadeInUp, fadeInUpTransition, fadeIn, viewportConfig } from '@/lib/animations'
import { FiActivity, FiDatabase, FiCpu, FiArrowRight, FiDownload } from '@/lib/icons'
import { getSoftwareApplicationSchema, getWebSiteSchema } from '@/lib/structuredData'
import { accuracy, accuracyParagraph, definition, platformLine, release } from '@/lib/release'

export default function Home(): React.ReactElement {
  return (
    <>
      <StructuredData data={getSoftwareApplicationSchema()} />
      <StructuredData data={getWebSiteSchema()} />
      <Header />
      <main id="main-content" tabIndex={-1} className="focus:outline-none min-h-screen">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4">
          <div className="container-custom mx-auto max-w-6xl">
            <m.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={fadeInUpTransition}
              className="text-center space-y-8 mb-12"
            >
              {/* Badge */}
              <div className="inline-block">
                <span className="font-mono text-xs px-3 py-1.5 border border-dashed border-accent-primary text-accent-primary tracking-wider">
                  FREE ALPHA · 64-BIT WINDOWS
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-cyan leading-[1.05] tracking-tight uppercase">
                Free engine simulator <br />
                <span className="text-text-primary">and virtual dyno</span>
              </h1>

              {/* Description */}
              <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                {definition} Free for any use, including commercial.
              </p>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button href="/download/" size="lg">
                  <FiDownload className="mr-2" />
                  Download for Windows (free)
                </Button>
                <Button href="/features/" size="lg" variant="secondary">
                  See How It Works
                  <FiArrowRight className="ml-2" />
                </Button>
              </div>
            </m.div>

            {/* Platform line: kept outside the motion wrappers so it is visible without JavaScript */}
            <p className="text-center text-text-tertiary text-sm -mt-6 mb-12">{platformLine}</p>

            {/* Metrics Strip */}
            <m.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ ...fadeInUpTransition, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-20"
            >
              {[
                {
                  value: `${accuracy.powerMape}%`,
                  label: `Avg peak-power error (${accuracy.engines} engines)`,
                },
                { value: String(release.contents.engines), label: 'Bundled engine configs' },
                { value: String(release.contents.parts), label: 'Catalogue parts (alpha)' },
                { value: `v${release.version}`, label: release.date },
              ].map((metric) => (
                <div key={metric.label} className="bg-background-primary p-6 text-center">
                  <div className="font-mono text-3xl md:text-4xl font-bold text-cyan mb-1">
                    {metric.value}
                  </div>
                  <div className="text-text-tertiary text-xs font-mono uppercase tracking-wide">
                    {metric.label}
                  </div>
                </div>
              ))}
            </m.div>

            <SectionDivider />

            {/* Interactive Demo Section */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-cyan mb-4">
                  SEE IT IN ACTION
                </h2>
                <p className="text-text-secondary max-w-2xl mx-auto">
                  Animated four-stroke cycle (an illustration). The simulator itself is a Windows
                  app; the terminal shows its real output.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PistonAnimation />
                <TerminalDemo />
              </div>
            </m.div>

            <SectionDivider />

            {/* Core Features */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-cyan mb-4">
                  CORE FEATURES
                </h2>
                <p className="text-text-secondary max-w-2xl mx-auto">
                  Built on textbook cycle models. It is not a 1-D gas-dynamics code like GT-POWER or
                  WAVE.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FeatureCard
                  icon={<FiActivity />}
                  title="Virtual Dyno System"
                  description="Inertia and brake dyno simulation with SAE J1349 and DIN 70020 correction, from a Windows GUI or the command line."
                />
                <FeatureCard
                  icon={<FiDatabase />}
                  title="Parts Catalogue"
                  description={`A ${release.contents.parts}-part catalogue (blocks, heads, pistons, rods, cranks, cams, turbochargers, superchargers, intakes) with compatibility checking. Alpha: the data is still being audited.`}
                />
                <FeatureCard
                  icon={<FiCpu />}
                  title="Physics-Based Modeling"
                  description={`Crank-angle cycle with Wiebe combustion and Woschni heat transfer, Chen-Flynn friction, slider-crank kinematics and ${release.contents.fuels} fuels.`}
                />
              </div>
            </m.div>

            <SectionDivider />

            {/* Technical Deep Dive */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-cyan mb-4">
                  UNDER THE HOOD
                </h2>
                <p className="text-text-secondary max-w-2xl mx-auto">
                  Each model is documented with its sources and its known limits in the docs that
                  ship with the download.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-4">
                    Thermodynamic Engine
                  </h3>
                  <ul className="space-y-3 text-text-secondary text-sm">
                    <ListItem>Crank-angle single-zone cycle with Wiebe heat release</ListItem>
                    <ListItem>Woschni wall heat transfer</ListItem>
                    <ListItem>Temperature-dependent gas properties</ListItem>
                    <ListItem>Knock-limited spark advance (Livengood–Wu)</ListItem>
                    <ListItem>
                      Volumetric-efficiency model with cam phasing and VTEC (a calibrated
                      correlation, not gas dynamics)
                    </ListItem>
                  </ul>
                </div>

                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-4">
                    Mechanical Systems
                  </h3>
                  <ul className="space-y-3 text-text-secondary text-sm">
                    <ListItem>Slider-crank kinematics and force analysis</ListItem>
                    <ListItem>Chen–Flynn friction</ListItem>
                    <ListItem>
                      Inertia and brake dyno with SAE J1349 and DIN 70020 correction
                    </ListItem>
                    <ListItem>Turbo and supercharger models (unvalidated)</ListItem>
                  </ul>
                </div>
              </div>
            </m.div>

            <SectionDivider />

            {/* Validation Section */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-cyan mb-4">
                  HOW ACCURATE IS IT?
                </h2>
                <p className="text-text-secondary max-w-3xl mx-auto leading-relaxed">
                  {accuracyParagraph}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border-2 border-dashed border-accent-primary p-8 bg-background-secondary text-center">
                  <div className="font-mono text-5xl font-bold text-cyan mb-3">
                    {accuracy.powerMape}%
                  </div>
                  <h3 className="font-display font-semibold text-lg text-text-primary mb-2">
                    Peak power
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Average error across {accuracy.engines} engines
                  </p>
                </div>

                <div className="border-2 border-dashed border-accent-primary p-8 bg-background-secondary text-center">
                  <div className="font-mono text-5xl font-bold text-cyan mb-3">
                    {accuracy.torqueMape}%
                  </div>
                  <h3 className="font-display font-semibold text-lg text-text-primary mb-2">
                    Peak torque
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Average error across {accuracy.engines} engines
                  </p>
                </div>

                <div className="border-2 border-dashed border-accent-primary p-8 bg-background-secondary text-center">
                  <div className="font-mono text-5xl font-bold text-cyan mb-3">
                    {accuracy.engines}
                  </div>
                  <h3 className="font-display font-semibold text-lg text-text-primary mb-2">
                    Engines compared
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Peak values at wide-open throttle, PISTON {release.version}
                  </p>
                </div>
              </div>
            </m.div>

            <SectionDivider />

            {/* Comparison Section */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-cyan mb-4">
                  HOW WE COMPARE
                </h2>
              </div>

              <div className="border-2 border-dashed border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full font-mono text-sm">
                    <thead>
                      <tr className="border-b-2 border-dashed border-border bg-background-secondary">
                        <th className="p-4 text-left text-text-tertiary font-normal">FEATURE</th>
                        <th className="p-4 text-center text-cyan font-bold">PISTON</th>
                        <th className="p-4 text-center text-text-tertiary font-normal">GT-POWER</th>
                        <th className="p-4 text-center text-text-tertiary font-normal">WAVE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {[
                        ['Price', 'Free', 'Quote only', 'Quote only'],
                        ['Physics-Based', '✓', '✓', '✓'],
                        ['Real Parts DB', '✓', '—', '—'],
                        ['Learning Curve', 'Hours', 'Months', 'Months'],
                      ].map(([feature, piston, gt, wave]) => (
                        <tr
                          key={feature}
                          className="hover:bg-background-secondary/50 transition-colors"
                        >
                          <td className="p-4 text-text-secondary">{feature}</td>
                          <td className="p-4 text-center text-cyan font-bold">{piston}</td>
                          <td className="p-4 text-center text-text-tertiary">{gt}</td>
                          <td className="p-4 text-center text-text-tertiary">{wave}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </m.div>

            <SectionDivider />

            {/* Roadmap */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-cyan mb-4">
                  ROADMAP
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-2 border-dashed border-accent-primary p-8 bg-background-secondary">
                  <div className="text-text-tertiary text-xs mb-3 font-mono">
                    SHIPPED IN {release.version.toUpperCase()}, STILL UNVALIDATED
                  </div>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <li>→ Windows GUI</li>
                    <li>→ Turbo and supercharger models</li>
                    <li>→ Knock-limited spark advance</li>
                    <li>→ Cam phasing and VTEC</li>
                  </ul>
                </div>

                <div className="border-2 border-dashed border-border p-8 bg-background-secondary">
                  <div className="text-text-tertiary text-xs mb-3 font-mono">NEXT</div>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    <li>→ Failure prediction</li>
                    <li>→ Cost calculator</li>
                    <li>→ A validated parts catalogue</li>
                  </ul>
                </div>
              </div>
            </m.div>

            <SectionDivider />

            {/* Final CTA */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="text-center border-2 border-dashed border-accent-primary p-12 bg-background-secondary"
            >
              <h2 className="font-display font-bold text-4xl md:text-5xl text-cyan mb-4 leading-[1.1]">
                START SIMULATING
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
                Free to use, including commercially. No registration required.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button href="/download/" size="lg">
                  <FiDownload className="mr-2" />
                  Download for Windows (free)
                </Button>
                <Button href="/docs/" size="lg" variant="secondary">
                  Read the Docs
                  <FiArrowRight className="ml-2" />
                </Button>
              </div>

              {/* Newsletter */}
              <div className="max-w-md mx-auto pt-8 border-t-2 border-dashed border-border">
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                  Stay Updated
                </h3>
                <p className="text-text-secondary text-sm mb-6">
                  Get notified about new features, releases, and updates.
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
