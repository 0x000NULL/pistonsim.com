'use client'

import { m } from 'framer-motion'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Button from '@/components/Button'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SectionDivider from '@/components/SectionDivider'
import ListItem from '@/components/ListItem'
import { fadeInUp, fadeInUpTransition } from '@/lib/animations'
import { PUBLISHER, accuracy, definition, freeAnswer, platformLine, release } from '@/lib/release'
import { breadcrumbs } from '@/lib/structuredData'

const h2 = 'font-display font-bold text-3xl text-cyan mb-8 uppercase'
const linkClass = 'text-accent-primary hover:text-accent-tertiary underline'
const fact = 'grid gap-2 p-6 md:grid-cols-[14rem_1fr] md:gap-8'
const term = 'font-mono text-sm uppercase tracking-wide text-text-tertiary'

export default function About(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="focus:outline-none min-h-screen pt-24">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container-custom mx-auto max-w-6xl">
            <Breadcrumb items={breadcrumbs('/about/')} className="mb-8" />
            <m.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={fadeInUpTransition}
              className="text-center space-y-8 mb-20"
            >
              <h1 className="font-display font-bold text-5xl md:text-7xl text-cyan leading-[1.1] tracking-tight uppercase">
                What is PISTON?
              </h1>
              <p className="text-text-secondary text-lg md:text-xl max-w-3xl mx-auto">
                {definition}
              </p>
            </m.div>

            <SectionDivider />

            {/* Facts: also the fact sheet, linked as /about/#facts */}
            <div id="facts" className="mb-20 scroll-mt-24">
              <h2 className={h2}>Facts</h2>
              <dl className="border-2 border-dashed border-border bg-background-secondary divide-y-2 divide-dashed divide-border">
                <div className={fact}>
                  <dt className={term}>Current release</dt>
                  <dd className="text-text-secondary">
                    v{release.version}, released {release.date}
                  </dd>
                </div>
                <div className={fact}>
                  <dt className={term}>Platform</dt>
                  <dd className="text-text-secondary">{platformLine}</dd>
                </div>
                <div className={fact}>
                  <dt className={term}>Price and licence</dt>
                  <dd className="text-text-secondary">
                    {freeAnswer}{' '}
                    <Link href="/license/" className={linkClass}>
                      Read the licence
                    </Link>
                  </dd>
                </div>
                <div className={fact}>
                  <dt className={term}>Bundled engines</dt>
                  <dd className="text-text-secondary">
                    {release.contents.engines} engine configurations
                  </dd>
                </div>
                <div className={fact}>
                  <dt className={term}>Accuracy</dt>
                  <dd className="text-text-secondary">
                    {accuracy.powerMape}% average peak-power error and {accuracy.torqueMape}%
                    average peak-torque error across {accuracy.engines} engines, at wide-open
                    throttle only.{' '}
                    <Link href="/faq/#accuracy" className={linkClass}>
                      How accurate is PISTON?
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>

            <SectionDivider />

            <div className="mb-20">
              <h2 className={h2}>Who builds PISTON</h2>
              <p className="text-text-secondary text-lg">
                PISTON is built by{' '}
                <a href="https://ethanaldrich.org" className={linkClass}>
                  Ethan Aldrich
                </a>{' '}
                and published by {PUBLISHER} For questions and bug reports, email{' '}
                <a href="mailto:support@pistonsim.com" className={linkClass}>
                  support@pistonsim.com
                </a>{' '}
                or see the{' '}
                <Link href="/contact/" className={linkClass}>
                  contact page
                </Link>
                .
              </p>
            </div>

            <SectionDivider />

            <div className="mb-20">
              <h2 className={h2}>How PISTON differs</h2>
              <ul className="space-y-3 text-text-secondary text-lg mb-6">
                <ListItem>
                  Unlike engine-sound simulators and games, PISTON predicts power and torque from
                  physics and publishes its error against {accuracy.engines} engines. It makes no
                  engine sound.
                </ListItem>
                <ListItem>
                  Unlike 1-D gas-dynamics codes such as GT-POWER or Ricardo WAVE, PISTON does not
                  simulate gas exchange (no valve flow, blowdown or ram effects), so it can&apos;t
                  tune intake runners or exhaust headers. It is free.
                </ListItem>
              </ul>
              <Link href="/vs/" className={linkClass}>
                How PISTON compares with other tools
              </Link>
            </div>

            <SectionDivider />

            <div className="mb-20">
              <h2 className={h2}>Not to be confused with</h2>
              <p className="text-text-secondary text-lg mb-6">
                PISTON (pistonsim.com) is a physics-based engine simulator and virtual dyno for
                64-bit Windows. It is not affiliated with other software called Piston, such as:
              </p>
              <ul className="space-y-3 text-text-secondary text-lg">
                <ListItem>
                  Piston Lap: Build Your Engine, an engine-building app for Android
                </ListItem>
                <ListItem>
                  Piston, a modular game engine written in Rust (PistonDevelopers)
                </ListItem>
                <ListItem>Piston, a general-purpose code-execution engine (engineer-man)</ListItem>
              </ul>
            </div>

            <SectionDivider />

            <div className="mb-20">
              <h2 className={h2}>The name</h2>
              <p className="text-text-secondary text-lg">
                PISTON stands for &quot;Physics Integrated Simulation for Tuning and Optimizing
                Naturally-aspirated/boosted&quot; engines, as the README in the download puts it.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <Button href="/download/">Download for Windows (free)</Button>
              <Button href="/docs/" variant="secondary">
                Read the docs
              </Button>
              <Button href="/faq/#accuracy" variant="secondary">
                How accurate is it?
              </Button>
              <Button href="/contact/" variant="secondary">
                Contact
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
