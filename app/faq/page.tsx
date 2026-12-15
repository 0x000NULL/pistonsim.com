'use client'

import { useState, useMemo } from 'react'
import { m } from 'framer-motion'
import Breadcrumb from '@/components/Breadcrumb'
import FAQItem from '@/components/FAQItem'
import NewsletterForm from '@/components/NewsletterForm'
import { fadeIn, fadeInUp, fadeInUpTransition, viewportConfig } from '@/lib/animations'
import { FAQ_CATEGORIES, faqData } from '@/lib/faq'
import { FiSearch } from '@/lib/icons'
import { breadcrumbs } from '@/lib/structuredData'

export default function FAQPage(): React.ReactElement {
  const [searchQuery, setSearchQuery] = useState('')

  // Filter FAQs based on search query
  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) {
      return faqData
    }

    const query = searchQuery.toLowerCase()
    return faqData.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        (faq.category ?? '').toLowerCase().includes(query)
    )
  }, [searchQuery])

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-background"
      >
        {/* Hero Section */}
        <section className="section-isolated py-24 px-6">
          <div className="container-custom mx-auto">
            <Breadcrumb items={breadcrumbs('/faq/')} className="mb-8" />
            <m.div
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              transition={fadeInUpTransition}
            >
              <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tight mb-6 text-cyan text-center uppercase">
                Frequently asked questions
              </h1>
              <p className="text-text-secondary text-lg md:text-xl max-w-3xl mx-auto text-center mb-8">
                Short answers about PISTON, the free engine simulator and virtual dyno for 64-bit
                Windows.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary w-5 h-5" />
                  <input
                    type="search"
                    placeholder="Search questions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-12 py-4 bg-background-secondary border-2 border-dashed border-border hover:border-border-hover focus:border-accent-primary text-text-primary placeholder-text-tertiary rounded-lg transition-colors duration-200 focus:outline-none"
                    aria-label="Search FAQ"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary transition-colors"
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <p className="mt-2 text-sm text-text-secondary text-center">
                    Found {filteredFaqs.length} result{filteredFaqs.length !== 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </m.div>
          </div>
        </section>

        {/* FAQ Grid */}
        <section className="section-isolated py-12 px-6">
          <div className="container-custom mx-auto max-w-4xl">
            {filteredFaqs.length > 0 ? (
              <div className="space-y-12">
                {FAQ_CATEGORIES.map((category) => {
                  const faqs = filteredFaqs.filter((faq) => faq.category === category)
                  if (faqs.length === 0) return null
                  return (
                    <div key={category}>
                      <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-cyan">
                        {category}
                      </h2>
                      <div className="space-y-4">
                        {faqs.map((faq) => (
                          <FAQItem
                            key={faq.id}
                            id={faq.id}
                            question={faq.question}
                            answer={faq.answer}
                            link={faq.link}
                          />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-text-secondary text-lg">
                  No FAQs found matching "{searchQuery}". Try a different search term.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="section-isolated py-24 px-6">
          <div className="container-custom mx-auto max-w-2xl">
            <m.div
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              variants={fadeIn}
              className="text-center"
            >
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 text-cyan">
                Still have questions?
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                Email{' '}
                <a
                  href="mailto:support@pistonsim.com"
                  className="text-accent-primary hover:underline"
                >
                  support@pistonsim.com
                </a>
                , or subscribe for release announcements.
              </p>
              <NewsletterForm
                variant="inline"
                placeholder="Enter your email"
                className="max-w-md mx-auto"
              />
            </m.div>
          </div>
        </section>
      </main>
    </>
  )
}
