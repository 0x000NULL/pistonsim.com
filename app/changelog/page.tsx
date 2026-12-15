'use client'

import React from 'react'
import Link from 'next/link'
import { m } from 'framer-motion'
import {
  FaRocket,
  FaCheckCircle,
  FaWrench,
  FaBug,
  FaExclamationTriangle,
  FaClock,
} from 'react-icons/fa'
import Breadcrumb from '@/components/Breadcrumb'
import NewsletterForm from '@/components/NewsletterForm'
import { fadeInUp } from '@/lib/animations'
import { accuracyParagraph, release } from '@/lib/release'
import { breadcrumbs } from '@/lib/structuredData'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface ChangelogEntry {
  version: string
  date: string
  status: 'current' | 'released'
  features: string[]
  improvements: string[]
  bugFixes: string[]
  breaking?: string[]
  notes?: React.ReactNode
}

export default function ChangelogPage(): React.ReactElement {
  const changelog: ChangelogEntry[] = [
    {
      // shortcut: reads the current release; copy its values in here before lib/release.ts moves on
      version: release.version,
      date: release.date,
      status: 'current',
      features: [
        'Windows GUI (piston-gui.exe) with configuration, results, live dashboard, parts, comparison and settings panels, and results export (partial and unvalidated; still incomplete)',
        'Command-line tool (piston.exe) with the run, simulate, report, optimize, validate, validate-dyno, export, wizard and version commands; the report command writes a self-contained HTML report',
        'Virtual dyno: inertia and brake dyno simulation with SAE, DIN and ISO corrections, and CSV and JSON export',
        'Thermodynamic cycle model with Wiebe combustion, Woschni heat transfer and a variable ratio of specific heats',
        'Mechanical model: slider-crank kinematics, force and cranktrain analysis, Chen-Flynn friction and accessory loads',
        'Turbocharger and supercharger models with compressor maps (partial and unvalidated; limited map coverage)',
        `Parts database with ${release.contents.parts} parts (partial and unvalidated; the data is still being audited for correctness)`,
        'Parts commands (parts list, search, show and compatible) that query the bundled catalogue',
      ],
      improvements: [],
      bugFixes: [],
      notes: (
        <>
          Initial alpha release. {accuracyParagraph} The installer, the portable ZIP and their
          SHA-256 checksums are on the{' '}
          <Link
            href="/download/"
            className="text-accent-primary hover:text-accent-tertiary underline"
          >
            download page
          </Link>
          .
        </>
      ),
    },
  ]

  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        {/* Hero Section */}
        <section className="container-custom py-20 md:py-32">
          <Breadcrumb items={breadcrumbs('/changelog/')} className="mb-8" />
          <m.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-mono text-4xl md:text-6xl lg:text-7xl font-bold mb-6">CHANGELOG</h1>
            <p className="text-lg md:text-xl text-text-secondary mb-12">
              Release notes for each PISTON release
            </p>
          </m.div>
        </section>

        {/* Changelog Entries */}
        <section className="py-20 bg-background-secondary">
          <div className="container-custom max-w-5xl">
            <div className="space-y-8">
              {changelog.map((entry, index) => (
                <m.div
                  key={entry.version}
                  id={`v${entry.version}`}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.05 }}
                  className={`scroll-mt-24 border-2 border-dashed p-8 ${
                    entry.status === 'current'
                      ? 'border-accent-primary bg-accent-primary/5'
                      : 'border-border'
                  }`}
                >
                  {/* Version Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">
                        v{entry.version}
                      </h2>
                      <p className="text-text-secondary flex items-center gap-2">
                        <FaClock className="w-4 h-4" />
                        <time dateTime={entry.date}>{entry.date}</time>
                        {entry.status === 'current' && <span>(Current)</span>}
                      </p>
                    </div>
                    {entry.status === 'current' && (
                      <span className="px-4 py-2 bg-accent-primary text-black font-mono font-bold text-sm">
                        CURRENT
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  {entry.features.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-mono text-lg font-bold mb-3 flex items-center gap-2">
                        <FaRocket className="text-accent-primary" />
                        New Features
                      </h3>
                      <ul className="space-y-2">
                        {entry.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-text-secondary">
                            <FaCheckCircle className="w-4 h-4 text-accent-primary mt-1 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Improvements */}
                  {entry.improvements.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-mono text-lg font-bold mb-3 flex items-center gap-2">
                        <FaWrench className="text-accent-tertiary" />
                        Improvements
                      </h3>
                      <ul className="space-y-2">
                        {entry.improvements.map((improvement, i) => (
                          <li key={i} className="flex items-start gap-2 text-text-secondary">
                            <FaCheckCircle className="w-4 h-4 text-accent-tertiary mt-1 flex-shrink-0" />
                            <span>{improvement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Bug Fixes */}
                  {entry.bugFixes.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-mono text-lg font-bold mb-3 flex items-center gap-2">
                        <FaBug className="text-green-500" />
                        Bug Fixes
                      </h3>
                      <ul className="space-y-2">
                        {entry.bugFixes.map((fix, i) => (
                          <li key={i} className="flex items-start gap-2 text-text-secondary">
                            <FaCheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                            <span>{fix}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Breaking Changes */}
                  {entry.breaking && entry.breaking.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-mono text-lg font-bold mb-3 flex items-center gap-2">
                        <FaExclamationTriangle className="text-red-500" />
                        Breaking Changes
                      </h3>
                      <ul className="space-y-2">
                        {entry.breaking.map((change, i) => (
                          <li key={i} className="flex items-start gap-2 text-text-secondary">
                            <FaExclamationTriangle className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Notes */}
                  {entry.notes && (
                    <div className="mt-6 p-4 bg-background-secondary border-l-4 border-accent-primary">
                      <p className="text-sm text-text-secondary">{entry.notes}</p>
                    </div>
                  )}
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* Subscribe for Updates */}
        <section className="py-20 bg-background-secondary">
          <div className="container-custom max-w-2xl">
            <m.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center"
            >
              <h2 className="font-mono text-3xl md:text-4xl font-bold mb-6">STAY UPDATED</h2>
              <p className="text-lg text-text-secondary mb-8">
                Get notified when new versions are released and features are added
              </p>
              <div className="max-w-md mx-auto">
                <NewsletterForm variant="inline" placeholder="your@email.com" />
              </div>
              <p className="text-sm text-text-tertiary mt-6">
                We respect your privacy. Unsubscribe anytime. See our{' '}
                <Link
                  href="/privacy/"
                  className="text-accent-primary hover:text-accent-tertiary underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </m.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
