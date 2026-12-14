import { FAQItem } from './types'
import { definition } from './release'

/**
 * Generates JSON-LD structured data for SoftwareApplication schema
 * Used on the homepage to describe PISTON software
 *
 * @returns SoftwareApplication schema object
 */
export function getSoftwareApplicationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'PISTON',
    applicationCategory: 'DesignApplication',
    applicationSubCategory: 'Engine simulation and virtual dynamometer',
    operatingSystem: 'Windows (64-bit)',
    description: definition,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      'Thermodynamic engine cycle with Wiebe combustion and Woschni heat transfer',
      'Virtual inertia and brake dyno with SAE J1349 correction',
      'Slider-crank kinematics and Chen-Flynn friction',
      'Desktop GUI and command-line tool',
      'CSV and JSON export; self-contained HTML reports',
      'Seeded parts database (alpha)',
      'Turbocharger and supercharger models (unvalidated)',
    ],
    url: 'https://pistonsim.com',
  }
}

/**
 * Generates JSON-LD structured data for Organization schema
 * Used on the about page to describe PISTON as an organization
 *
 * @returns Organization schema object
 */
export function getOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PISTON',
    url: 'https://pistonsim.com',
    logo: 'https://pistonsim.com/og-image.png',
    description: 'Making professional-grade engine simulation accessible to everyone',
    foundingDate: '2024',
    sameAs: [
      // Add social media URLs when available
    ],
  }
}

/**
 * Generates JSON-LD structured data for FAQ schema
 * Used on the FAQ page to display rich results in search
 *
 * @param faqs - Array of FAQ items
 * @returns FAQPage schema object
 */
export function getFAQSchema(faqs: FAQItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * Generates JSON-LD structured data for WebSite schema
 *
 * @returns WebSite schema object
 */
export function getWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PISTON',
    url: 'https://pistonsim.com',
    description: definition,
  }
}
