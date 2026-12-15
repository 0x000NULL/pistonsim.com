'use client'

import { m } from 'framer-motion'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SectionDivider from '@/components/SectionDivider'
import ListItem from '@/components/ListItem'
import NewsletterForm from '@/components/NewsletterForm'
import { fadeInUp, fadeInUpTransition, fadeIn, viewportConfig } from '@/lib/animations'
import { FiMail } from '@/lib/icons'
import { PUBLISHER, accuracyParagraph, definition, freeAnswer } from '@/lib/release'
import { breadcrumbs } from '@/lib/structuredData'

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

            {/* Who it's for */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12">WHO IT&apos;S FOR</h2>

              <div className="border-2 border-dashed border-border p-8 bg-background-secondary">
                <p className="text-text-secondary text-lg mb-6">PISTON is built for:</p>
                <ul className="space-y-3 text-text-secondary text-lg">
                  <ListItem className="mr-1">Independent engine builders and tuning shops</ListItem>
                  <ListItem className="mr-1">
                    Automotive enthusiasts working on project cars
                  </ListItem>
                  <ListItem className="mr-1">Students</ListItem>
                </ul>
              </div>
            </m.div>

            <SectionDivider />

            {/* Price and accuracy */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12">
                PRICE AND ACCURACY
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="border-2 border-dashed border-accent-primary p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-4">Free to Use</h3>
                  <p className="text-text-secondary">{freeAnswer}</p>
                </div>

                <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-cyan mb-4">Accuracy</h3>
                  <p className="text-text-secondary">{accuracyParagraph}</p>
                </div>
              </div>

              <div className="mt-8 border-2 border-dashed border-border p-8 bg-background-secondary">
                <h3 className="font-display font-semibold text-xl text-cyan mb-4">
                  How to Use the Numbers
                </h3>
                <p className="text-text-secondary">
                  Use PISTON to compare builds and understand trends, not instead of a dyno. Confirm
                  the numbers that matter on a real dynamometer.
                </p>
              </div>
            </m.div>

            <SectionDivider />

            {/* About the Project */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12">ABOUT THE PROJECT</h2>

              <div className="border-2 border-dashed border-border p-8 bg-background-secondary">
                <p className="text-text-secondary text-lg">
                  PISTON is built by Ethan Aldrich and published by {PUBLISHER}
                </p>
              </div>
            </m.div>

            <SectionDivider />

            {/* Contact Section */}
            <m.div
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="mb-20"
            >
              <h2 className="font-display font-bold text-3xl text-cyan mb-12 text-center">
                GET IN TOUCH
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="border-2 border-dashed border-border p-8 bg-background-secondary">
                  <div className="flex items-center gap-3 mb-4">
                    <FiMail className="w-6 h-6 text-accent-primary" />
                    <h3 className="font-display font-semibold text-xl text-text-primary">
                      Stay Updated
                    </h3>
                  </div>
                  <p className="text-text-secondary mb-6">
                    Subscribe to get notifications about new features and releases.
                  </p>
                  <NewsletterForm variant="inline" placeholder="Enter your email" />
                </div>

                <div className="border-2 border-dashed border-border p-8 bg-background-secondary">
                  <h3 className="font-display font-semibold text-xl text-text-primary mb-4">
                    Support & Feedback
                  </h3>
                  <div className="space-y-4 text-text-secondary">
                    <p>
                      Have questions or feedback? Email{' '}
                      <a
                        href="mailto:support@pistonsim.com"
                        className="text-accent-primary hover:text-accent-tertiary underline"
                      >
                        support@pistonsim.com
                      </a>
                      .
                    </p>
                    <ul className="space-y-2">
                      <ListItem>Report bugs or request features</ListItem>
                      <ListItem>Share your build configurations</ListItem>
                      <ListItem>Contribute validation data</ListItem>
                    </ul>
                    <p className="text-text-tertiary text-sm pt-4">
                      Bug reports and feature requests can also go on GitHub: see the{' '}
                      <Link
                        href="/contact/"
                        className="text-accent-primary hover:text-accent-tertiary underline"
                      >
                        contact page
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </m.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
