'use client'

import { useEffect, useId, useState, memo } from 'react'
import Link from 'next/link'
import { m } from 'framer-motion'
import { FiChevronDown } from '@/lib/icons'

interface FAQItemProps {
  /** Anchor id; the item opens when the URL hash points at it */
  id: string
  question: string
  answer: string
  link?: { href: string; label: string }
  defaultOpen?: boolean
}

/**
 * Accessible FAQ accordion item.
 *
 * The answer is always in the HTML (hidden with a CSS class while closed), so
 * crawlers that never click still read it.
 */
const FAQItem = memo(function FAQItem({
  id,
  question,
  answer,
  link,
  defaultOpen = false,
}: FAQItemProps): React.ReactElement {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const panelId = useId()

  useEffect(() => {
    const openIfTargeted = () => {
      if (window.location.hash === `#${id}`) setIsOpen(true)
    }
    openIfTargeted()
    window.addEventListener('hashchange', openIfTargeted)
    return () => window.removeEventListener('hashchange', openIfTargeted)
  }, [id])

  return (
    <div
      id={id}
      className="scroll-mt-24 border-2 border-dashed border-border hover:border-border-hover transition-colors duration-200"
    >
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        type="button"
      >
        <span className="font-display font-semibold text-text-primary text-lg">{question}</span>
        <m.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <FiChevronDown className="w-5 h-5 text-accent-primary" aria-hidden="true" />
        </m.div>
      </button>

      <div
        id={panelId}
        className={
          isOpen
            ? 'px-6 pb-4 pt-2 text-text-secondary leading-relaxed whitespace-pre-line'
            : 'hidden'
        }
      >
        {answer}
        {link && (
          <>
            {' '}
            {link.href.startsWith('/') ? (
              <Link href={link.href} className="text-accent-primary hover:underline">
                {link.label}
              </Link>
            ) : (
              <a href={link.href} className="text-accent-primary hover:underline">
                {link.label}
              </a>
            )}
          </>
        )}
      </div>
    </div>
  )
})

export default FAQItem
