import { ReactNode } from 'react'

// Navigation
export interface NavLink {
  href: string
  label: string
}

// Features
export interface FeatureItem {
  icon: ReactNode
  title: string
  description: string
}

// Metrics
export interface MetricData {
  value: string
  label: string
}

// Route constants
export const ROUTES = {
  HOME: '/',
  FEATURES: '/features/',
  ABOUT: '/about/',
  FAQ: '/faq/',
  DOWNLOAD: '/download/',
  DOCS: '/docs/',
  ACCURACY: '/docs/accuracy/',
  CONTACT: '/contact/',
  COMPARISON: '/vs/',
  PRICING: '/pricing/',
  TROUBLESHOOTING: '/docs/troubleshooting/',
  PHYSICS: '/docs/physics/',
  CHANGELOG: '/changelog/',
  TERMS: '/terms/',
  PRIVACY: '/privacy/',
  LICENSE: '/license/',
  TRADEMARKS: '/trademarks/',
} as const

export type Route = (typeof ROUTES)[keyof typeof ROUTES]

// Newsletter
export interface NewsletterFormState {
  email: string
  isSubmitting: boolean
  isSuccess: boolean
  error: string | null
}

export interface NewsletterResponse {
  success: boolean
  message: string
  error?: string
}

export interface NewsletterValidation {
  isValid: boolean
  error: string | null
}

export interface RateLimitState {
  attempts: number
  lastAttempt: number
  isBlocked: boolean
}

// FAQ
export interface FAQItem {
  /** Anchor on /faq/, e.g. 'is-it-free' */
  id: string
  question: string
  /** Plain text, shown as written (line breaks kept) and used verbatim in the FAQPage markup */
  answer: string
  category?: string
  /** Optional link shown after the answer */
  link?: { href: string; label: string }
}
